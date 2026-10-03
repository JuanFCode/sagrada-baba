const jwt = require('jsonwebtoken');
const env = require('../config/env');
const prisma = require('../lib/prisma');
const HttpError = require('../lib/http-error');

// Devuelve el usuario del Bearer token, null si no hay token, o lanza 401 si es inválido.
// Se consulta la base en cada request para que quitar isAdmin o borrar
// un usuario tenga efecto inmediato, sin esperar a que expire el token.
async function userFromRequest(req) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return null;

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch {
    throw HttpError.unauthorized('Sesión inválida o expirada.');
  }

  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user) throw HttpError.unauthorized('Sesión inválida o expirada.');
  return user;
}

async function requireAuth(req, res, next) {
  const user = await userFromRequest(req);
  if (!user) throw HttpError.unauthorized();
  req.user = user;
  next();
}

// Carga req.user si viene un token válido; si no hay token o ya no sirve,
// sigue como invitado (un token vencido no debe romper rutas públicas).
async function optionalAuth(req, res, next) {
  req.user = await userFromRequest(req).catch(() => null);
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user?.isAdmin) throw HttpError.forbidden('Solo administradores.');
  next();
}

module.exports = { requireAuth, optionalAuth, requireAdmin };
