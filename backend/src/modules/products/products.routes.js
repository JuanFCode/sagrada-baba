const { Router } = require('express');
const controller = require('./products.controller');
const { createProductSchema, updateProductSchema } = require('./products.schemas');
const validateBody = require('../../middleware/validate');
const { requireAuth, optionalAuth, requireAdmin } = require('../../middleware/auth');

const router = Router();
const adminOnly = [requireAuth, requireAdmin];

router.get('/', optionalAuth, controller.list);
router.get('/:slug', optionalAuth, controller.getOne);
router.post('/', adminOnly, validateBody(createProductSchema), controller.create);
router.put('/:slug', adminOnly, validateBody(updateProductSchema), controller.update);
router.delete('/:slug', adminOnly, controller.remove);

module.exports = router;
