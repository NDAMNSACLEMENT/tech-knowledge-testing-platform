const express = require('express');
const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Result = require('../models/Result');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get dashboard statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const userResults = await Result.find({ userId: req.userId });
    const totalQuizzes = await Quiz.countDocuments();
    const totalUsers = await User.countDocuments();

    const stats = {
      userRank: 0,
      totalQuizzesCompleted: userResults.length,
      averageScore: userResults.length > 0 
        ? Math.round(userResults.reduce((sum, r) => sum + r.percentage, 0) / userResults.length)
        : 0,
      totalQuizzesAvailable: totalQuizzes,
      totalUsers: totalUsers,
      totalScore: user.totalScore,
      skillLevel: user.skillLevel
    };

    // Calculate user rank
    const betterScores = await User.countDocuments({ totalScore: { $gt: user.totalScore } });
    stats.userRank = betterScores + 1;

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get quiz recommendations based on user's skill level and performance
router.get('/recommendations', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const userResults = await Result.find({ userId: req.userId })
      .populate('quizId', 'domain difficulty');

    // Get weak domains (where user scored < 70%)
    const weakDomains = {};
    userResults.forEach(result => {
      if (result.percentage < 70 && result.quizId) {
        weakDomains[result.quizId.domain] = (weakDomains[result.quizId.domain] || 0) + 1;
      }
    });

    // Recommend quizzes in weak domains
    const recommendations = await Quiz.find({
      isPublished: true,
      domain: { $in: Object.keys(weakDomains) },
      difficulty: user.skillLevel
    }).limit(5);

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user progress by domain
router.get('/progress', auth, async (req, res) => {
  try {
    const results = await Result.find({ userId: req.userId })
      .populate('quizId', 'domain title');

    const progressByDomain = {};
    results.forEach(result => {
      if (!progressByDomain[result.quizId.domain]) {
        progressByDomain[result.quizId.domain] = {
          totalAttempts: 0,
          totalScore: 0,
          averageScore: 0,
          passed: 0
        };
      }
      progressByDomain[result.quizId.domain].totalAttempts++;
      progressByDomain[result.quizId.domain].totalScore += result.percentage;
      if (result.passed) progressByDomain[result.quizId.domain].passed++;
    });

    // Calculate averages
    Object.keys(progressByDomain).forEach(domain => {
      const data = progressByDomain[domain];
      data.averageScore = Math.round(data.totalScore / data.totalAttempts);
    });

    res.json(progressByDomain);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
