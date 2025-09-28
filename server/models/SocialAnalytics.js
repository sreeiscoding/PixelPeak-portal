const mongoose = require('mongoose');

const socialAnalyticsSchema = new mongoose.Schema({
  source: {
    type: String,
    required: true
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  fetchedAt: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('SocialAnalytics', socialAnalyticsSchema);
