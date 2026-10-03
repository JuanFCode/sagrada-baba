// Carga el catálogo inicial. Es idempotente: si un producto ya existe
// (mismo slug) NO se toca, así no se pierden cambios hechos desde el admin.
const prisma = require('../src/lib/prisma');
const { serializeSpecs } = require('../src/modules/products/products.service');
const PRODUCTS = require('./data/products');

async function main() {
  let created = 0;
  for (const product of PRODUCTS) {
    const exists = await prisma.product.findUnique({ where: { slug: product.slug } });
    if (exists) continue;
    await prisma.product.create({ data: { ...product, specs: serializeSpecs(product.specs) } });
    created += 1;
  }
  console.log(`Seed completo: ${created} creados, ${PRODUCTS.length - created} ya existían.`);
}

main()
  .catch((err) => {
    console.error('Error al sembrar la base de datos:', err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
