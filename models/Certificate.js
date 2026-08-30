const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz'
  },
  certificateName: String,
  domain: String,
  difficulty: String,
  earnedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: Date,
  certificateCode: {
    type: String,
    unique: true
  },
  score: Number,
  isValid: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Certificate', certificateSchema);
