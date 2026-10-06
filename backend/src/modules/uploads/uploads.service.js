const crypto = require('node:crypto');
const sharp = require('sharp');
const storage = require('../../lib/storage');
const HttpError = require('../../lib/http-error');

const MAX_DIMENSION = 1600;

// Normaliza cualquier foto a WebP liviano: corrige orientación, limita tamaño,
// y elimina metadatos (GPS de la cámara, etc.).
async function saveImage(file) {
  if (!file) throw HttpError.badRequest('Adjunta una imagen en el campo "file".');

  let buffer;
  try {
    buffer = await sharp(file.buffer)
      .rotate()
      .resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    throw HttpError.badRequest('El archivo no es una imagen válida.');
  }

  const now = new Date();
  const key = `images/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${crypto.randomUUID()}.webp`;
  const url = await storage.save(key, buffer, 'image/webp');
  return { url };
}

module.exports = { saveImage };
