const express = require('express');
const Result = require('../models/Result');
const Quiz = require('../models/Quiz');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Submit quiz result
router.post('/', auth, async (req, res) => {
  try {
    const { quizId, answers, timeTaken } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    let score = 0;
    let maxScore = 0;
    const resultAnswers = [];

    // Calculate score
    quiz.questions.forEach((question, index) => {
      maxScore += question.points || 1;
      const userAnswer = answers[index];
      const isCorrect = JSON.stringify(userAnswer) === JSON.stringify(question.correctAnswer);
      
      if (isCorrect) {
        score += question.points || 1;
      }

      resultAnswers.push({
        questionId: question.questionId,
        userAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        pointsEarned: isCorrect ? (question.points || 1) : 0
      });
    });

    const percentage = (score / maxScore) * 100;
    const passed = percentage >= quiz.passingScore;

    const result = new Result({
      userId: req.userId,
      quizId,
      score,
      maxScore,
      percentage: Math.round(percentage),
      passed,
      timeTaken,
      answers: resultAnswers
    });

    await result.save();

    // Update user stats
    const user = await User.findById(req.userId);
    user.completedQuizzes.push({
      quizId,
      score: result.percentage,
      completedAt: new Date()
    });
    user.totalScore += score;
    await user.save();

    res.status(201).json({
      message: 'Quiz submitted successfully',
      result: {
        score,
        maxScore,
        percentage: result.percentage,
        passed,
        feedback: passed ? 'Congratulations! You passed!' : 'Keep practicing to improve your score!'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user results
router.get('/user/history', auth, async (req, res) => {
  try {
    const results = await Result.find({ userId: req.userId })
      .populate('quizId', 'title domain difficulty')
      .sort({ completedAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get result details
router.get('/:resultId', auth, async (req, res) => {
  try {
    const result = await Result.findById(req.params.resultId);
    if (!result) return res.status(404).json({ error: 'Result not found' });

    if (result.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
