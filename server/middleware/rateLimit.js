const rateLimit = require('express-rate-limit');
const RateLimit = require('../models/RateLimit');

const ONE_MINUTE_MS = 60 * 1000;
const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const MAX_USER_DAILY_AI = parseInt(process.env.MAX_USER_DAILY_AI_REQUESTS || '60', 10);
const MAX_GLOBAL_DAILY_AI = parseInt(process.env.MAX_GLOBAL_DAILY_AI_REQUESTS || '1000', 10);
const MAX_USER_HOURLY_UPLOADS = parseInt(process.env.MAX_USER_HOURLY_UPLOADS || '10', 10);
const MAX_PROMPT_CHARS = 8000;

/**
 * Atomically increment a distributed rate-limit counter in MongoDB.
 * Survives Vercel serverless cold starts and multiple concurrent instances.
 */
async function checkDistributedQuota(key, limit, windowMs) {
  const now = new Date();
  const nextExpiry = new Date(now.getTime() + windowMs);

  // Reset expired counter if present, otherwise increment atomically
  let doc = await RateLimit.findOne({ key });
  if (doc && doc.expiresAt <= now) {
    await RateLimit.deleteOne({ _id: doc._id });
    doc = null;
  }

  doc = await RateLimit.findOneAndUpdate(
    { key },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: nextExpiry }
    },
    { upsert: true, new: true }
  );

  return {
    allowed: doc.count <= limit,
    count: doc.count,
    limit,
    resetAt: doc.expiresAt
  };
}

// 1. General API burst limiter (per IP, per serverless instance)
const generalLimiter = rateLimit({
  windowMs: ONE_MINUTE_MS,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { msg: 'Too many requests. Please slow down and try again in a minute.' }
});

// 2. Strict Auth limiter (prevents brute-force login & mass fake account registration)
const authLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { msg: 'Too many authentication attempts. Please wait 15 minutes before trying again.' }
});

// 3. AI per-minute burst limiter (per authenticated user or IP)
const aiBurstLimiter = rateLimit({
  windowMs: ONE_MINUTE_MS,
  max: 12,
  keyGenerator: (req) => (req.user && req.user.id) ? `ai_burst:${req.user.id}` : req.ip,
  standardHeaders: true,
  legacyHeaders: false,
  validate: { keyGeneratorIpFallback: false },
  message: { msg: 'You are sending AI requests too fast. Please wait a minute before trying again.' }
});

// 4. Distributed AI Daily Quota + Global Circuit Breaker + Prompt Size Cap
const aiQuotaLimiter = async (req, res, next) => {
  try {
    // Reject oversized prompt payloads before hitting Gemini API
    if (req.body && typeof req.body.question === 'string' && req.body.question.length > MAX_PROMPT_CHARS) {
      return res.status(400).json({
        msg: `Question is too long (${req.body.question.length} chars). Maximum allowed is ${MAX_PROMPT_CHARS} characters.`
      });
    }

    const userId = (req.user && req.user.id) ? req.user.id : req.ip;
    const todayKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD UTC

    // Global daily circuit breaker protects your Gemini API wallet across all users
    const globalStatus = await checkDistributedQuota(`ai_global:${todayKey}`, MAX_GLOBAL_DAILY_AI, ONE_DAY_MS);
    res.setHeader('X-RateLimit-Global-Limit', MAX_GLOBAL_DAILY_AI);
    res.setHeader('X-RateLimit-Global-Remaining', Math.max(0, MAX_GLOBAL_DAILY_AI - globalStatus.count));

    if (!globalStatus.allowed) {
      return res.status(429).json({
        msg: 'Daily platform AI capacity reached. Please try again tomorrow.'
      });
    }

    // Per-user daily quota
    const userStatus = await checkDistributedQuota(`ai_user:${userId}:${todayKey}`, MAX_USER_DAILY_AI, ONE_DAY_MS);
    res.setHeader('X-RateLimit-Limit', MAX_USER_DAILY_AI);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, MAX_USER_DAILY_AI - userStatus.count));

    if (!userStatus.allowed) {
      return res.status(429).json({
        msg: `Daily AI limit (${MAX_USER_DAILY_AI} requests/day) reached. Your quota resets in 24 hours.`
      });
    }

    next();
  } catch (err) {
    // Fail open only on transient DB error so legitimate users aren't blocked if rate-limit store hiccups,
    // while aiBurstLimiter still protects the instance.
    console.error('AI quota check warning:', err.message);
    next();
  }
};

// 5. Distributed PDF Upload limiter (prevents storage abuse on MongoDB Atlas)
const uploadLimiter = async (req, res, next) => {
  try {
    const userId = (req.user && req.user.id) ? req.user.id : req.ip;
    const hourKey = new Date().toISOString().slice(0, 13); // YYYY-MM-DDTHH
    const status = await checkDistributedQuota(`pdf_upload:${userId}:${hourKey}`, MAX_USER_HOURLY_UPLOADS, ONE_HOUR_MS);

    if (!status.allowed) {
      return res.status(429).json({
        msg: `Upload limit reached (${MAX_USER_HOURLY_UPLOADS} PDFs per hour). Please try again later.`
      });
    }

    next();
  } catch (err) {
    console.error('Upload quota check warning:', err.message);
    next();
  }
};

module.exports = {
  generalLimiter,
  authLimiter,
  aiBurstLimiter,
  aiQuotaLimiter,
  uploadLimiter
};
