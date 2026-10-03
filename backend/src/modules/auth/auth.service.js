const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const prisma = require('../../lib/prisma');
const HttpError = require('../../lib/http-error');

const BCRYPT_ROUNDS = 12;

// Nunca exponer el hash de la contraseña.
function toPublicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    phone: user.phone,
    isAdmin: user.isAdmin,
    createdAt: user.createdAt,
  };
}

function signToken(user) {
  return jwt.sign({ sub: user.id }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
}

function hashPassword(password) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

async function register({ name, email, password }) {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw HttpError.conflict('Ya existe una cuenta con ese correo.');

  const user = await prisma.user.create({
    data: { name, email, password: await hashPassword(password) },
  });

  return { token: signToken(user), user: toPublicUser(user) };
}

async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user && (await bcrypt.compare(password, user.password));
  if (!valid) throw HttpError.unauthorized('Correo o contraseña incorrectos.');

  return { token: signToken(user), user: toPublicUser(user) };
}

async function updateProfile(userId, data) {
  const user = await prisma.user.update({ where: { id: userId }, data });
  return toPublicUser(user);
}

module.exports = { register, login, updateProfile, hashPassword, toPublicUser };
