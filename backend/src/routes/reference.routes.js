const express = require('express');
const itemController = require('../controllers/item.controller');
const { authenticateJWT } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateJWT, itemController.references);

module.exports = router;
