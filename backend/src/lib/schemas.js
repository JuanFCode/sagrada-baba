const { z } = require('zod');

// Piezas de validación reutilizadas por varios módulos.

// "" -> null, para campos opcionales que vienen de formularios.
const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => v || null);

const requiredText = (label, max) =>
  z.string({ error: `${label} es obligatorio.` }).trim().min(1, `${label} es obligatorio.`).max(max);

// Número entero >= 0 opcional; "" o null -> null.
const optionalInt = (label) =>
  z
    .union([z.literal(''), z.null(), z.coerce.number().int(`${label} debe ser un número entero.`).min(0, `${label} no puede ser negativo.`)])
    .optional()
    .transform((v) => (v === '' ? null : v));

const sortOrder = z.coerce.number().int().min(0).max(9999).optional();

module.exports = { optionalText, requiredText, optionalInt, sortOrder };
