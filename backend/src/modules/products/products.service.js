const prisma = require('../../lib/prisma');
const HttpError = require('../../lib/http-error');
const { slugify } = require('../../lib/slug');

const INCLUDE = { images: { orderBy: { sortOrder: 'asc' }, select: { url: true } } };

const ORDER_BY = {
  default: [{ createdAt: 'asc' }],
  newest: [{ createdAt: 'desc' }],
  price_asc: [{ price: 'asc' }],
  price_desc: [{ price: 'desc' }],
};

// En la base `specs` se guarda como texto JSON; hacia afuera siempre es objeto.
function serializeSpecs(specs) {
  if (specs === undefined) return undefined;
  return specs && Object.keys(specs).length > 0 ? JSON.stringify(specs) : null;
}

function parseSpecs(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function toPublicProduct(product) {
  return {
    ...product,
    specs: parseSpecs(product.specs),
    specsEn: parseSpecs(product.specsEn),
    images: (product.images ?? []).map((image) => image.url),
  };
}

// La galería se reemplaza completa: el orden del array es el orden de las fotos.
function galleryWrite(images) {
  if (images === undefined) return undefined;
  return { deleteMany: {}, create: images.map((url, sortOrder) => ({ url, sortOrder })) };
}

function assertValidOffer(price, compareAtPrice) {
  if (compareAtPrice != null && compareAtPrice <= price) {
    throw HttpError.badRequest('El precio anterior debe ser mayor al precio actual para mostrarse como oferta.');
  }
}

async function findBySlugOrFail(slug) {
  const product = await prisma.product.findUnique({ where: { slug }, include: INCLUDE });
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
async function list({ category, brand, featured, sort = 'default', includeInactive = false } = {}) {
  const products = await prisma.product.findMany({
    where: {
      ...(category && { category }),
      ...(brand && { brand: { equals: brand, mode: 'insensitive' } }),
      ...(featured !== undefined && { featured }),
      ...(!includeInactive && { active: true, categoryRef: { active: true } }),
    },
    orderBy: ORDER_BY[sort],
    include: INCLUDE,
  });
  return products.map(toPublicProduct);
}

async function getBySlug(slug, { includeInactive = false } = {}) {
  const product = await findBySlugOrFail(slug);
  if (!product.active && !includeInactive) throw HttpError.notFound('Producto no encontrado.');
  return toPublicProduct(product);
}

async function create({ images, ...data }) {
  assertValidOffer(data.price, data.compareAtPrice);
  const product = await prisma.product.create({
    data: {
      ...data,
      slug: await uniqueSlug(data.name),
      specs: serializeSpecs(data.specs),
      specsEn: serializeSpecs(data.specsEn),
      // Producto nuevo: no hay galería previa que borrar, solo se crea.
      images: images?.length ? { create: galleryWrite(images).create } : undefined,
    },
    include: INCLUDE,
  });
  return toPublicProduct(product);
}

async function update(slug, { images, ...data }) {
  const current = await findBySlugOrFail(slug);
  assertValidOffer(data.price ?? current.price, data.compareAtPrice !== undefined ? data.compareAtPrice : current.compareAtPrice);
  const product = await prisma.product.update({
    where: { slug },
    data: { ...data, specs: serializeSpecs(data.specs), specsEn: serializeSpecs(data.specsEn), images: galleryWrite(images) },
    include: INCLUDE,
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
