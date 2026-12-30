const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { signup, login, logout } = require('../controllers/authController');

// Public
router.post('/signup', signup);
router.post('/login', login);

// Protected
router.post('/logout', authMiddleware, logout);

module.exports = router;
