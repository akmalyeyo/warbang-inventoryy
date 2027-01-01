const express = require('express');
const reportController = require('../controllers/report.controller');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/inventory', authenticateJWT, authorizeRoles('Owner', 'Admin'), reportController.inventory);

module.exports = router;
