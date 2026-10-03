const { ZodError } = require('zod');
const HttpError = require('../lib/http-error');
const env = require('../config/env');

function notFound(req, res) {
  res.status(404).json({ error: 'Ruta no encontrada.' });
}

// Todas las respuestas de error tienen la forma { error: string }.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({ error: err.issues[0]?.message || 'Datos inválidos.' });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido.' });
  }

  if (err.name === 'MulterError') {
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'La imagen supera el tamaño máximo (10 MB).' : 'Archivo inválido.';
    return res.status(400).json({ error: message });
  }

  // Errores conocidos de Prisma
  if (err.code === 'P2003') {
    return res.status(400).json({ error: 'Referencia inválida (por ejemplo, una categoría que no existe).' });
  }
  if (err.code === 'P2002') {
    return res.status(409).json({ error: 'Ya existe un registro con esos datos.' });
  }
  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Recurso no encontrado.' });
  }

  console.error(err);
  res.status(500).json({
    error: env.isProduction ? 'Error interno del servidor.' : err.message,
  });
}

module.exports = { notFound, errorHandler };
