// Carga el catálogo y los banners iniciales. Es idempotente: lo que ya existe
// NO se toca, así no se pierden cambios hechos desde el admin.
// Las categorías las crea la migración 20261003100000_storefront.
const prisma = require('../src/lib/prisma');
const { serializeSpecs } = require('../src/modules/products/products.service');
const PRODUCTS = [
  ...require('./data/products'),
  ...require('./data/sluggers-vapes'),
  ...require('./data/sluggers-prerolls'),
];
const BANNERS = require('./data/banners');

async function main() {
  let created = 0;
  for (const product of PRODUCTS) {
    const exists = await prisma.product.findUnique({ where: { slug: product.slug } });
    if (exists) continue;
    const { images = [], ...fields } = product;
    await prisma.product.create({
      data: {
        ...fields,
        featured: Boolean(product.has3dModel),
        specs: serializeSpecs(product.specs),
        images: { create: images.map((url, sortOrder) => ({ url, sortOrder })) },
      },
    });
    created += 1;
  }
  console.log(`Productos: ${created} creados, ${PRODUCTS.length - created} ya existían.`);

  // Banners de ejemplo solo en una base sin banners.
  if ((await prisma.banner.count()) === 0) {
    await prisma.banner.createMany({ data: BANNERS });
    console.log(`Banners: ${BANNERS.length} creados.`);
  }
}

main()
  .catch((err) => {
    console.error('Error al sembrar la base de datos:', err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
