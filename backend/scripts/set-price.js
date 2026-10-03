// Ver y cambiar precios desde la consola.
//   npm run price               -> lista todos los productos
//   npm run price -- vn1 15000  -> cambia el precio de vn1 a $15.000
// Agrega ":prod" (npm run price:prod) para operar sobre producción.
const prisma = require('../src/lib/prisma');
const productsService = require('../src/modules/products/products.service');

const fmt = (n) => '$' + Number(n).toLocaleString('es-CO');

async function printAll() {
  const products = await productsService.list();
  if (products.length === 0) {
    console.log('La base de datos está vacía. Ejecuta primero: npm run db:seed');
    return;
  }
  console.log('\nCódigo  | Precio        | Producto');
  console.log('--------|---------------|--------------------------------');
  for (const p of products) {
    console.log(`${p.slug.padEnd(7)} | ${fmt(p.price).padEnd(13)} | ${p.name}`);
  }
}

async function setPrice(slug, rawPrice) {
  const price = parseInt(String(rawPrice || '').replace(/[^0-9]/g, ''), 10);
  if (!price) {
    console.log('Precio inválido. Escribe solo números, por ejemplo: 15000');
    return;
  }
  const before = await productsService.getBySlug(slug);
  const after = await productsService.update(slug, { price });
  console.log(`\nListo: ${after.name}`);
  console.log(`  Precio anterior: ${fmt(before.price)}`);
  console.log(`  Precio nuevo:    ${fmt(after.price)}`);
}

async function main() {
  const [slug, price] = process.argv.slice(2);
  if (!slug) return printAll();
  return setPrice(slug.trim().toLowerCase(), price);
}

main()
  .catch((err) => {
    console.error('Error:', err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
