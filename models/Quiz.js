const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  domain: {
    type: String,
    enum: [
      'cybersecurity',
      'networking',
      'cloud-computing',
      'database',
      'web-development',
      'devops',
      'ethical-hacking',
      'cryptography',
      'system-security',
      'infrastructure'
    ],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'expert'],
    required: true
  },
  timeLimit: {
    type: Number, // in minutes
    default: 30
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  passingScore: {
    type: Number,
    default: 70 // percentage
  },
  questions: [{
    questionId: mongoose.Schema.Types.ObjectId,
    question: String,
    questionType: {
      type: String,
      enum: ['multiple-choice', 'true-false', 'fill-blank', 'coding'],
      default: 'multiple-choice'
    },
    options: [String],
    correctAnswer: mongoose.Schema.Types.Mixed,
    explanation: String,
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard']
    },
    points: {
      type: Number,
      default: 1
    }
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Quiz', quizSchema);
