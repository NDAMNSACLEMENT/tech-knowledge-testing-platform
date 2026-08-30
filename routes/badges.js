const express = require('express');
const { Badge, UserBadge } = require('../models/Badge');
const { auth } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// Get all available badges
router.get('/', async (req, res) => {
  try {
    const badges = await Badge.find();
    res.json(badges);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user badges
router.get('/user/earned', auth, async (req, res) => {
  try {
    const badges = await UserBadge.find({ userId: req.userId })
      .populate('badgeId')
      .sort({ earnedAt: -1 });
    res.json(badges);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Award badge to user (admin/system use)
router.post('/award', auth, async (req, res) => {
  try {
    const { badgeId, userId } = req.body;
    const badge = await Badge.findById(badgeId);
    
    if (!badge) return res.status(404).json({ error: 'Badge not found' });

    // Check if user already has this badge
    const existingBadge = await UserBadge.findOne({ userId, badgeId });
    if (existingBadge) {
      return res.status(400).json({ error: 'User already has this badge' });
    }

    const userBadge = new UserBadge({ userId, badgeId });
    await userBadge.save();

    res.status(201).json(userBadge);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create badge (admin only)
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, icon, criteria, requirement } = req.body;

    const badge = new Badge({
      name,
      description,
      icon,
      criteria,
      requirement
    });

    await badge.save();
    res.status(201).json(badge);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
