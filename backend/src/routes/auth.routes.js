const express = require('express');
const authController = require('../controllers/auth.controller');
const { authenticateJWT } = require('../middleware/auth');

const router = express.Router();

router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);
router.get('/me', authenticateJWT, authController.me);

module.exports = router;
