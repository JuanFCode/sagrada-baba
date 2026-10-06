const { z } = require('zod');
const { optionalText, optionalInt } = require('../../lib/schemas');

const SORTS = ['default', 'price_asc', 'price_desc', 'newest'];

const productSchema = z.object({
  name: z.string({ error: 'El nombre es obligatorio.' }).trim().min(1, 'El nombre es obligatorio.').max(120),
  brand: optionalText(60),
  price: z.coerce
    .number({ error: 'El precio debe ser un número.' })
    .int('El precio debe ser un número entero.')
    .positive('El precio debe ser mayor a 0.'),
  compareAtPrice: optionalInt('El precio anterior'),
  // Debe existir en la tabla Category (la base lo garantiza con llave foránea).
  category: z.string({ error: 'La categoría es obligatoria.' }).trim().min(1, 'La categoría es obligatoria.'),
  description: z.string({ error: 'La descripción es obligatoria.' }).trim().min(1, 'La descripción es obligatoria.'),
  tag: optionalText(40),
  // Inglés (opcional; vacío = se muestra el español)
  nameEn: optionalText(120),
  tagEn: optionalText(40),
  descriptionEn: optionalText(4000),
  specsEn: z.record(z.string(), z.string()).nullish(),
  emoji: optionalText(16),
  image: optionalText(500),
  // Galería adicional (sin la portada), en orden.
  images: z.array(z.string().trim().min(1).max(500)).max(12, 'Máximo 12 fotos por producto.').optional(),
  specs: z.record(z.string(), z.string()).nullish(),
  has3dModel: z.boolean().optional(),
  modelUrl: optionalText(500),
  // null o vacío = sin control de inventario
  stock: optionalInt('El stock'),
  active: z.boolean().optional(),
  featured: z.boolean().optional(),
});

const createProductSchema = productSchema;
const updateProductSchema = productSchema.partial();

const listQuerySchema = z.object({
  category: z.string().trim().max(40).optional().catch(undefined),
  brand: z.string().trim().max(60).optional().catch(undefined),
  featured: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional()
    .catch(undefined),
  sort: z.enum(SORTS).default('default').catch('default'),
});

module.exports = { createProductSchema, updateProductSchema, listQuerySchema };
