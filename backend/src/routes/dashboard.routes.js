const express = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const { authenticateJWT } = require('../middleware/auth');

const router = express.Router();

router.get('/summary', authenticateJWT, dashboardController.getSummary);

module.exports = router;
