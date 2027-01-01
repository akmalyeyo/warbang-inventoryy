const express = require('express');
const transactionController = require('../controllers/transaction.controller');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateJWT);

router.get('/', transactionController.list);
router.post('/', authorizeRoles('Owner', 'Admin', 'Petugas Gudang'), transactionController.create);

module.exports = router;
