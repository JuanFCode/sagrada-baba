const { Router } = require('express');
const controller = require('./auth.controller');
const { registerSchema, loginSchema } = require('./auth.schemas');
const validateBody = require('../../middleware/validate');
const { requireAuth } = require('../../middleware/auth');

const router = Router();

router.post('/register', validateBody(registerSchema), controller.register);
router.post('/login', validateBody(loginSchema), controller.login);
router.get('/me', requireAuth, controller.me);

module.exports = router;
