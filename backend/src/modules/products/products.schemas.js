const { z } = require('zod');

const CATEGORIES = ['vape-nic', 'vape-thc', 'dest-nic', 'dest-thc'];

// "" -> null, para campos opcionales que vienen de formularios.
const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => v || null);

const productSchema = z.object({
  name: z.string({ error: 'El nombre es obligatorio.' }).trim().min(1, 'El nombre es obligatorio.').max(120),
  price: z.coerce
    .number({ error: 'El precio debe ser un número.' })
    .int('El precio debe ser un número entero.')
    .positive('El precio debe ser mayor a 0.'),
  category: z.enum(CATEGORIES, { error: `Categoría inválida. Usa: ${CATEGORIES.join(', ')}.` }),
  description: z.string({ error: 'La descripción es obligatoria.' }).trim().min(1, 'La descripción es obligatoria.'),
  tag: optionalText(40),
  emoji: optionalText(16),
  image: optionalText(500),
  specs: z.record(z.string(), z.string()).nullish(),
  has3dModel: z.boolean().optional(),
  modelUrl: optionalText(500),
  // null o vacío = sin control de inventario
  stock: z
    .union([z.literal(''), z.null(), z.coerce.number().int('El stock debe ser un número entero.').min(0, 'El stock no puede ser negativo.')])
    .optional()
    .transform((v) => (v === '' ? null : v)),
  active: z.boolean().optional(),
});

const createProductSchema = productSchema;
const updateProductSchema = productSchema.partial();

module.exports = { CATEGORIES, createProductSchema, updateProductSchema };
