const { Router } = require('express');
const { z } = require('zod');
const prisma = require('../../lib/prisma');
const validateBody = require('../../middleware/validate');
const { requireAuth, requireAdmin } = require('../../middleware/auth');
const { authLimiter } = require('../../middleware/rate-limit');

const subscribeSchema = z.object({
  email: z
    .string({ error: 'El correo es obligatorio.' })
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: 'Correo inválido.' })),
});

const router = Router();
const adminOnly = [requireAuth, requireAdmin];

// Idempotente: suscribirse dos veces no es un error.
router.post('/', authLimiter, validateBody(subscribeSchema), async (req, res) => {
  const { email } = req.body;
  await prisma.subscriber.upsert({ where: { email }, update: {}, create: { email } });
  res.status(201).json({ ok: true });
});

router.get('/', adminOnly, async (req, res) => {
  const subscribers = await prisma.subscriber.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ subscribers });
});

router.delete('/:email', adminOnly, async (req, res) => {
  await prisma.subscriber.delete({ where: { email: req.params.email.toLowerCase() } });
  res.status(204).end();
});

module.exports = router;
