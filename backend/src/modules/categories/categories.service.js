const { z } = require('zod');
const prisma = require('../../lib/prisma');
const HttpError = require('../../lib/http-error');
const { slugify } = require('../../lib/slug');
const { optionalText, requiredText, sortOrder } = require('../../lib/schemas');

const categorySchema = z.object({
  name: requiredText('El nombre', 60),
  description: optionalText(300),
  nameEn: optionalText(60),
  descriptionEn: optionalText(300),
  image: optionalText(500),
  sortOrder,
  active: z.boolean().optional(),
});

const createCategorySchema = categorySchema.extend({
  // Opcional: si no viene se genera del nombre. No se puede cambiar después (lo usan las URLs).
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, 'El identificador solo admite minúsculas, números y guiones.')
    .max(40)
    .optional(),
});
const updateCategorySchema = categorySchema.partial();

async function list({ includeInactive = false } = {}) {
  const categories = await prisma.category.findMany({
    where: includeInactive ? undefined : { active: true },
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    include: { _count: { select: { products: true } } },
  });
  return categories.map(({ _count, ...category }) => ({ ...category, productCount: _count.products }));
}

async function create({ slug, ...data }) {
  return prisma.category.create({ data: { ...data, slug: slug || slugify(data.name) } });
}

async function update(slug, data) {
  const exists = await prisma.category.findUnique({ where: { slug } });
  if (!exists) throw HttpError.notFound('Categoría no encontrada.');
  return prisma.category.update({ where: { slug }, data });
}

async function remove(slug) {
  const count = await prisma.product.count({ where: { category: slug } });
  if (count > 0) {
    throw HttpError.conflict(`La categoría tiene ${count} productos. Muévelos u ocúltala en lugar de eliminarla.`);
  }
  await prisma.category.delete({ where: { slug } });
}

module.exports = { list, create, update, remove, createCategorySchema, updateCategorySchema };
