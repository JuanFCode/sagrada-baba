const fs = require('node:fs/promises');
const path = require('node:path');
const env = require('../../config/env');

// Desarrollo: guarda en backend/uploads/ y app.js lo sirve en /uploads.
const UPLOADS_DIR = path.join(__dirname, '..', '..', '..', 'uploads');

async function save(key, buffer) {
  const filePath = path.join(UPLOADS_DIR, key);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, buffer);
  return `${env.PUBLIC_URL}/uploads/${key}`;
}

module.exports = { save, UPLOADS_DIR };
