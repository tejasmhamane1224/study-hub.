const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const aiController = require('../controllers/ai.controller');
const { aiBurstLimiter, aiQuotaLimiter } = require('../middleware/rateLimit');

router.post('/ask/:chapterId', auth, aiBurstLimiter, aiQuotaLimiter, aiController.askQuestion);
router.post('/chat/:chapterId', auth, aiBurstLimiter, aiQuotaLimiter, aiController.askQuestion);
router.post('/quiz/:chapterId', auth, aiBurstLimiter, aiQuotaLimiter, aiController.generateQuiz);
router.post('/generate/:chapterId', auth, aiBurstLimiter, aiQuotaLimiter, aiController.generateQuiz);
router.post('/chat', auth, aiBurstLimiter, aiQuotaLimiter, aiController.generalChat);
router.get('/history/:chapterId', auth, aiController.getHistory);
router.post('/summary-video/:chapterId', auth, aiBurstLimiter, aiQuotaLimiter, aiController.generateSummaryVideo);

module.exports = router;
