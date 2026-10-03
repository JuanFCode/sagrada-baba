const { rateLimit } = require('express-rate-limit');
const env = require('../config/env');

// Límites por IP para endpoints que se pueden abusar (fuerza bruta, spam de pedidos).
// En tests se desactivan para no interferir.
function limiter({ windowMinutes, max, message }) {
  return rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit: max,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skip: () => env.NODE_ENV === 'test',
    handler: (req, res) => res.status(429).json({ error: message }),
  });
}

const authLimiter = limiter({
  windowMinutes: 15,
  max: 20,
  message: 'Demasiados intentos. Espera unos minutos e intenta de nuevo.',
});

const orderLimiter = limiter({
  windowMinutes: 60,
  max: 15,
  message: 'Demasiados pedidos seguidos. Escríbenos por WhatsApp si necesitas ayuda.',
});

module.exports = { authLimiter, orderLimiter };
