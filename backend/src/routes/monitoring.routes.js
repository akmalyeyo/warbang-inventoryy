const express = require('express');
const monitoringController = require('../controllers/monitoring.controller');
const { authenticateJWT } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateJWT, monitoringController.list);

module.exports = router;
