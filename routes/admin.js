const express = require('express');
const Quiz = require('../models/Quiz');
const Result = require('../models/Result');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Create admin - This should be protected and done carefully
router.post('/create-admin', async (req, res) => {
  try {
    // In production, this should require a special admin token
    const { username, email, password } = req.body;
    const User = require('../models/User');
    
    const user = new User({
      username,
      email,
      password,
      isAdmin: true
    });
    
    await user.save();
    res.status(201).json({ message: 'Admin created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all quizzes (for admin)
router.get('/quizzes/all', auth, async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate('createdBy', 'username email');
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Publish/Unpublish quiz
router.put('/quizzes/:id/publish', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    if (quiz.createdBy.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    quiz.isPublished = !quiz.isPublished;
    await quiz.save();
    res.json({ message: 'Quiz published status updated', isPublished: quiz.isPublished });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get quiz statistics
router.get('/quizzes/:id/stats', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    const results = await Result.find({ quizId: req.params.id });
    const stats = {
      totalAttempts: results.length,
      averageScore: results.length > 0 
        ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length)
        : 0,
      passRate: results.length > 0
        ? Math.round((results.filter(r => r.passed).length / results.length) * 100)
        : 0,
      averageTimeTaken: results.length > 0
        ? Math.round(results.reduce((sum, r) => sum + r.timeTaken, 0) / results.length)
        : 0
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete quiz
router.delete('/quizzes/:id', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    if (quiz.createdBy.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Quiz.deleteOne({ _id: req.params.id });
    res.json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get platform statistics (admin only)
router.get('/platform-stats', auth, async (req, res) => {
  try {
    const User = require('../models/User');
    const totalUsers = await User.countDocuments();
    const totalQuizzes = await Quiz.countDocuments();
    const totalResults = await Result.countDocuments();
    const publishedQuizzes = await Quiz.countDocuments({ isPublished: true });

    const stats = {
      totalUsers,
      totalQuizzes,
      publishedQuizzes,
      totalResults,
      averageQuizzesPerUser: totalUsers > 0 ? Math.round(totalResults / totalUsers) : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
