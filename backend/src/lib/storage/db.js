const prisma = require('../prisma');
const env = require('../../config/env');

// Producción en Render: el disco del servidor se borra en cada deploy, así que el archivo
// se guarda en la base (tabla StoredFile) y app.js lo sirve en /uploads/<key>, la misma
// URL que usa el driver local.
async function save(key, buffer, contentType) {
  await prisma.storedFile.create({ data: { key, contentType, data: buffer } });
  return `${env.PUBLIC_URL}/uploads/${key}`;
}

function read(key) {
  return prisma.storedFile.findUnique({ where: { key } });
}

module.exports = { save, read };
