const { Router } = require('express');
const multer = require('multer');
const HttpError = require('../../lib/http-error');
const { requireAuth, requireAdmin } = require('../../middleware/auth');
const { saveImage } = require('./uploads.service');

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/heic', 'image/heif'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    ALLOWED_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(HttpError.badRequest('Formato no permitido. Usa JPG, PNG, WebP o HEIC.')),
});

const router = Router();

router.post('/', requireAuth, requireAdmin, upload.single('file'), async (req, res) => {
  res.status(201).json(await saveImage(req.file));
});

module.exports = router;
