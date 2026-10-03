// Asistente interactivo para agregar un producto.
//   Local:      npm run product:add
//   Producción: npm run product:add:prod
const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline/promises');
const prisma = require('../src/lib/prisma');
const productsService = require('../src/modules/products/products.service');
const { createProductSchema } = require('../src/modules/products/products.schemas');

const IMAGES_DIR = path.join(__dirname, '..', '..', 'frontend', 'public', 'images');

const CATEGORIES = [
  { id: 'vape-nic', name: 'Vapes de nicotina', emoji: '💨' },
  { id: 'vape-thc', name: 'Baterías / vape THC', emoji: '🔌' },
  { id: 'dest-nic', name: 'Papeles y accesorios', emoji: '📄' },
  { id: 'dest-thc', name: 'Destilados THC', emoji: '💊' },
];

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const fmt = (n) => '$' + Number(n).toLocaleString('es-CO');

async function askRequired(question) {
  for (;;) {
    const answer = (await rl.question(question)).trim();
    if (answer) return answer;
    console.log('  (Este dato es obligatorio)');
  }
}

async function askCategory() {
  console.log('Categorías:');
  CATEGORIES.forEach((c, i) => console.log(`  ${i + 1}. ${c.name} (${c.id})`));
  for (;;) {
    const category = CATEGORIES[parseInt(await rl.question('Elige la categoría (1-4): '), 10) - 1];
    if (category) return category;
    console.log('  Escribe un número del 1 al 4.');
  }
}

async function askPrice() {
  for (;;) {
    const price = parseInt((await rl.question('Precio, solo números (ej: 25000): ')).replace(/[^0-9]/g, ''), 10);
    if (price > 0) return price;
    console.log('  Precio inválido.');
  }
}

async function main() {
  console.log('\n=== AGREGAR PRODUCTO NUEVO ===\n');

  const category = await askCategory();
  const name = (await askRequired('Nombre del producto (ej: GEEK BAR 15K PUFF): ')).toUpperCase();
  const price = await askPrice();
  const description = await askRequired('Descripción (1-3 frases): ');
  const tag = ((await rl.question('Etiqueta [Enter = NUEVO]: ')).trim() || 'NUEVO').toUpperCase();
  const emoji = (await rl.question(`Emoji [Enter = ${category.emoji}]: `)).trim() || category.emoji;
  const image = (await rl.question('Archivo de foto [Enter = sin foto] (ej: product-geek-bar.jpeg): ')).trim() || null;

  if (image && !fs.existsSync(path.join(IMAGES_DIR, image))) {
    console.log(`  AVISO: no encontré "${image}" en frontend/public/images/. Cópiala ahí o saldrá el emoji.`);
  }

  const data = createProductSchema.parse({ name, price, category: category.id, description, tag, emoji, image });

  console.log('\n--- Revisa antes de guardar ---');
  console.log(`  Nombre:      ${data.name}`);
  console.log(`  Precio:      ${fmt(data.price)}`);
  console.log(`  Categoría:   ${category.name}`);
  console.log(`  Etiqueta:    ${data.tag}`);
  console.log(`  Emoji:       ${data.emoji}`);
  console.log(`  Foto:        ${data.image || '(sin foto, se usa el emoji)'}`);
  console.log(`  Descripción: ${data.description}\n`);

  const confirm = (await rl.question('¿Guardar? (s/n): ')).trim().toLowerCase();
  if (confirm !== 's' && confirm !== 'si') {
    console.log('Cancelado. No se guardó nada.');
    return;
  }

  const product = await productsService.create(data);
  console.log(`\nGuardado: ${product.name} (${fmt(product.price)}) — código "${product.slug}".`);
}

main()
  .catch((err) => {
    console.error('Error:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    rl.close();
    await prisma.$disconnect();
  });
