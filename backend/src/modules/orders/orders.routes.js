const { Router } = require('express');
const controller = require('./orders.controller');
const { createOrderSchema, updateStatusSchema } = require('./orders.schemas');
const validateBody = require('../../middleware/validate');
const { requireAuth, optionalAuth, requireAdmin } = require('../../middleware/auth');
const { orderLimiter } = require('../../middleware/rate-limit');

const router = Router();
const adminOnly = [requireAuth, requireAdmin];

// Clientes (con o sin cuenta)
router.post('/', orderLimiter, optionalAuth, validateBody(createOrderSchema), controller.create);
router.get('/mine', requireAuth, controller.listMine);
router.get('/track/:number', controller.track);

// Administración (rutas fijas antes de /:id)
router.get('/', adminOnly, controller.list);
router.get('/stats', adminOnly, controller.stats);
router.get('/:id', adminOnly, controller.getOne);
router.patch('/:id/status', adminOnly, validateBody(updateStatusSchema), controller.updateStatus);

module.exports = router;
