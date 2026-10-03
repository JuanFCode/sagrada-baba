const jwt = require('jsonwebtoken');
const env = require('../config/env');
const prisma = require('../lib/prisma');
const HttpError = require('../lib/http-error');

// Verifica el Bearer token y carga el usuario en req.user.
// Se consulta la base en cada request para que quitar isAdmin o borrar
// un usuario tenga efecto inmediato, sin esperar a que expire el token.
async function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) throw HttpError.unauthorized();

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch {
    throw HttpError.unauthorized('Sesión inválida o expirada.');
  }

  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user) throw HttpError.unauthorized('Sesión inválida o expirada.');

  req.user = user;
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user?.isAdmin) throw HttpError.forbidden('Solo administradores.');
  next();
}

module.exports = { requireAuth, requireAdmin };
