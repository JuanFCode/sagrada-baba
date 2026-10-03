const { Router } = require('express');
const controller = require('./auth.controller');
const { registerSchema, loginSchema, updateProfileSchema } = require('./auth.schemas');
const validateBody = require('../../middleware/validate');
const { requireAuth } = require('../../middleware/auth');
const { authLimiter } = require('../../middleware/rate-limit');

const router = Router();

router.post('/register', authLimiter, validateBody(registerSchema), controller.register);
router.post('/login', authLimiter, validateBody(loginSchema), controller.login);
router.get('/me', requireAuth, controller.me);
router.patch('/me', requireAuth, validateBody(updateProfileSchema), controller.updateMe);

module.exports = router;
