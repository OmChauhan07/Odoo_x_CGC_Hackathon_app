// server/routes/auth.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, updateUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// @desc    Register a new user
router.post('/register', registerUser);

// @desc    Login user
router.post('/login', loginUser);

// @desc    Get user profile
// @route   GET /api/auth/profile
router.get('/profile', protect, getUserProfile);

// @desc    Update user profile
// @route   PUT /api/auth/profile
router.put('/profile', protect, updateUserProfile);

// @desc    Auth with Google
// @route   GET /api/auth/google
router.get('/google', (req, res) => {
  res.send('Logging in with Google'); // Placeholder
});

// @desc    Google auth callback
// @route   GET /api/auth/google/callback
router.get('/google/callback', (req, res) => {
  res.send('Google callback'); // Placeholder
});

module.exports = router;