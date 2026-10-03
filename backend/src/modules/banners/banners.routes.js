const { Router } = require('express');
const service = require('./banners.service');
const validateBody = require('../../middleware/validate');
const { requireAuth, optionalAuth, requireAdmin } = require('../../middleware/auth');

const router = Router();
const adminOnly = [requireAuth, requireAdmin];

router.get('/', optionalAuth, async (req, res) => {
  const includeInactive = Boolean(req.user?.isAdmin && req.query.includeInactive === 'true');
  res.json({ banners: await service.list({ includeInactive }) });
});

router.post('/', adminOnly, validateBody(service.createBannerSchema), async (req, res) => {
  res.status(201).json({ banner: await service.create(req.body) });
});

router.put('/:id', adminOnly, validateBody(service.updateBannerSchema), async (req, res) => {
  res.json({ banner: await service.update(req.params.id, req.body) });
});

router.delete('/:id', adminOnly, async (req, res) => {
  await service.remove(req.params.id);
  res.status(204).end();
});

module.exports = router;
