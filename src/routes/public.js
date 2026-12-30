const express = require('express');
const router = express.Router();
const { getPublicInfo } = require('../controllers/publicController');

router.get('/info', getPublicInfo);

module.exports = router;
