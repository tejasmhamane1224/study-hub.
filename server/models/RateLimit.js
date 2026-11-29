const mongoose = require('mongoose');

const RateLimitSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  count: {
    type: Number,
    default: 0
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 } // MongoDB TTL index automatically deletes expired documents
  }
});

module.exports = mongoose.model('RateLimit', RateLimitSchema);
