const { Router } = require('express');
const service = require('./categories.service');
const validateBody = require('../../middleware/validate');
const { requireAuth, optionalAuth, requireAdmin } = require('../../middleware/auth');

const router = Router();
const adminOnly = [requireAuth, requireAdmin];

router.get('/', optionalAuth, async (req, res) => {
  const includeInactive = Boolean(req.user?.isAdmin && req.query.includeInactive === 'true');
  res.json({ categories: await service.list({ includeInactive }) });
});

router.post('/', adminOnly, validateBody(service.createCategorySchema), async (req, res) => {
  res.status(201).json({ category: await service.create(req.body) });
});

router.put('/:slug', adminOnly, validateBody(service.updateCategorySchema), async (req, res) => {
  res.json({ category: await service.update(req.params.slug, req.body) });
});

router.delete('/:slug', adminOnly, async (req, res) => {
  await service.remove(req.params.slug);
  res.status(204).end();
});

module.exports = router;
