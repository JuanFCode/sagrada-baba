const authService = require('./auth.service');

async function register(req, res) {
  const session = await authService.register(req.body);
  res.status(201).json(session);
}

async function login(req, res) {
  const session = await authService.login(req.body);
  res.json(session);
}

function me(req, res) {
  res.json({ user: authService.toPublicUser(req.user) });
}

module.exports = { register, login, me };
