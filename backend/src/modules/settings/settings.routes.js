const { Router } = require('express');
const service = require('./settings.service');
const validateBody = require('../../middleware/validate');
const { requireAuth, requireAdmin } = require('../../middleware/auth');

const router = Router();

// Público: la tienda los necesita para el anuncio, WhatsApp y redes.
router.get('/', async (req, res) => {
  res.json({ settings: await service.getAll() });
});

router.put('/', requireAuth, requireAdmin, validateBody(service.updateSettingsSchema), async (req, res) => {
  res.json({ settings: await service.update(req.body) });
});

module.exports = router;
