const prisma = require('../../lib/prisma');
const HttpError = require('../../lib/http-error');
const { slugify } = require('../../lib/slug');

// En la base `specs` se guarda como texto JSON; hacia afuera siempre es objeto.
function serializeSpecs(specs) {
  if (specs === undefined) return undefined;
  return specs && Object.keys(specs).length > 0 ? JSON.stringify(specs) : null;
}

function toPublicProduct(product) {
  let specs = null;
  if (product.specs) {
    try {
      specs = JSON.parse(product.specs);
    } catch {
      specs = null;
    }
  }
  return { ...product, specs };
}

async function findBySlugOrFail(slug) {
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) throw HttpError.notFound('Producto no encontrado.');
  return product;
}

async function uniqueSlug(name) {
  const base = slugify(name);
  let slug = base;
  for (let n = 2; await prisma.product.findUnique({ where: { slug } }); n += 1) {
    slug = `${base}-${n}`;
  }
  return slug;
}

// includeInactive solo para administradores.
async function list({ category, includeInactive = false } = {}) {
  const products = await prisma.product.findMany({
    where: {
      ...(category && { category }),
      ...(!includeInactive && { active: true }),
    },
    orderBy: { createdAt: 'asc' },
  });
  return products.map(toPublicProduct);
}

async function getBySlug(slug, { includeInactive = false } = {}) {
  const product = await findBySlugOrFail(slug);
  if (!product.active && !includeInactive) throw HttpError.notFound('Producto no encontrado.');
  return toPublicProduct(product);
}

async function create(data) {
  const product = await prisma.product.create({
    data: {
      ...data,
      slug: await uniqueSlug(data.name),
      specs: serializeSpecs(data.specs),
    },
  });
  return toPublicProduct(product);
}

async function update(slug, data) {
  await findBySlugOrFail(slug);
  const product = await prisma.product.update({
    where: { slug },
    data: { ...data, specs: serializeSpecs(data.specs) },
  });
  return toPublicProduct(product);
}

async function remove(slug) {
  const product = await findBySlugOrFail(slug);
  const ordered = await prisma.orderItem.count({ where: { productId: product.id } });
  if (ordered > 0) {
    throw HttpError.conflict('Este producto tiene pedidos: desactívalo en lugar de eliminarlo.');
  }
  await prisma.product.delete({ where: { slug } });
}

module.exports = { list, getBySlug, create, update, remove, serializeSpecs };
