const express = require('express');
const itemController = require('../controllers/item.controller');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateJWT);

router.get('/', itemController.list);
router.get('/:id', itemController.detail);
router.post('/', authorizeRoles('Owner', 'Admin', 'Petugas Gudang'), itemController.create);
router.put('/:id', authorizeRoles('Owner', 'Admin', 'Petugas Gudang'), itemController.update);
router.delete('/:id', authorizeRoles('Owner', 'Admin'), itemController.remove);

module.exports = router;
