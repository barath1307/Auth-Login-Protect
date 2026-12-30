const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { getProfile, getDashboard } = require('../controllers/protectedController');

// All routes in this router require authentication
router.use(authMiddleware);

router.get('/profile', getProfile);
router.get('/dashboard', getDashboard);

module.exports = router;
