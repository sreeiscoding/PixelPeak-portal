const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  designerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  clientSource: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true
  },
  deadline: {
    type: Date,
    required: true
  },
  earnings: {
    type: Number,
    required: true
  },
  fileUrls: [{
    type: String
  }]
}, {
  timestamps: true // Adds createdAt and updatedAt
});

module.exports = mongoose.model('Project', projectSchema);
