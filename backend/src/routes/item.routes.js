const express = require('express');
const itemController = require('../controllers/item.controller');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateJWT);

router.get('/', itemController.list);
router.get('/:id', itemController.detail);
router.post('/', authorizeRoles('Admin', 'Petugas Gudang'), itemController.create);
router.put('/:id', authorizeRoles('Admin', 'Petugas Gudang'), itemController.update);
router.delete('/:id', authorizeRoles('Admin'), itemController.remove);

module.exports = router;
