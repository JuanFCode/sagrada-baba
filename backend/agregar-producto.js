// Herramienta interactiva para agregar un producto nuevo a la base de datos.
// Se usa con AGREGAR-PRODUCTO.bat (o: node agregar-producto.js)
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const readline = require('node:readline/promises');
const prisma = require('./src/lib/prisma');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const CATEGORIAS = [
  { id: 'vape-nic', nombre: 'Vapes de nicotina', emoji: '💨' },
  { id: 'vape-thc', nombre: 'Baterias / vape THC', emoji: '🔌' },
  { id: 'dest-nic', nombre: 'Papeles y accesorios', emoji: '📄' },
  { id: 'dest-thc', nombre: 'Destilados THC', emoji: '💊' },
];

const fmt = (n) => '$' + Number(n).toLocaleString('es-CO');

// Genera un codigo (slug) a partir del nombre: "LOST MARY 5K" -> "lost-mary-5k"
function generarSlug(nombre) {
  return nombre
    .normalize('NFD').replace(/\p{Diacritic}/gu, '') // quita tildes
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'producto';
}

async function slugDisponible(base) {
  let slug = base;
  let n = 2;
  while (await prisma.product.findUnique({ where: { slug } })) {
    slug = `${base}-${n}`;
    n += 1;
  }
  return slug;
}

async function preguntarObligatorio(pregunta) {
  let respuesta = '';
  while (!respuesta.trim()) {
    respuesta = await rl.question(pregunta);
    if (!respuesta.trim()) console.log('  (Este dato es obligatorio)');
  }
  return respuesta.trim();
}

async function main() {
  console.log('');
  console.log('=== AGREGAR PRODUCTO NUEVO ===');
  console.log('');

  // 1. Categoria
  console.log('Categorias:');
  CATEGORIAS.forEach((c, i) => console.log(`  ${i + 1}. ${c.nombre} (${c.id})`));
  let categoria = null;
  while (!categoria) {
    const op = await rl.question('Elige la categoria (1-4): ');
    categoria = CATEGORIAS[parseInt(op, 10) - 1] || null;
    if (!categoria) console.log('  Escribe un numero del 1 al 4.');
  }

  // 2. Datos basicos
  const nombre = await preguntarObligatorio('Nombre del producto (ej: GEEK BAR 15K PUFF): ');

  let precio = 0;
  while (!precio) {
    const p = await rl.question('Precio, solo numeros (ej: 25000): ');
    precio = parseInt(String(p).replace(/[^0-9]/g, ''), 10) || 0;
    if (!precio) console.log('  Precio invalido.');
  }

  const descripcion = await preguntarObligatorio('Descripcion (1-3 frases): ');
  const tag = (await rl.question('Etiqueta [Enter = NUEVO] (ej: BESTSELLER, PREMIUM): ')).trim() || 'NUEVO';
  const emoji = (await rl.question(`Emoji [Enter = ${categoria.emoji}]: `)).trim() || categoria.emoji;

  // 3. Imagen (opcional)
  let imagen = (await rl.question('Nombre del archivo de foto [Enter = sin foto] (ej: product-geek-bar.jpeg): ')).trim() || null;
  if (imagen) {
    const rutaImagen = path.join(__dirname, '..', 'publicar', imagen);
    if (!fs.existsSync(rutaImagen)) {
      console.log(`  AVISO: no encontre "${imagen}" en la carpeta publicar/.`);
      console.log('  Copia la foto ahi con ese nombre exacto o el producto saldra con emoji.');
    }
  }

  // 4. Confirmar
  const slug = await slugDisponible(generarSlug(nombre));
  console.log('');
  console.log('--- Revisa antes de guardar ---');
  console.log(`  Codigo:      ${slug}`);
  console.log(`  Nombre:      ${nombre}`);
  console.log(`  Precio:      ${fmt(precio)}`);
  console.log(`  Categoria:   ${categoria.nombre}`);
  console.log(`  Etiqueta:    ${tag}`);
  console.log(`  Emoji:       ${emoji}`);
  console.log(`  Foto:        ${imagen || '(sin foto, se usa el emoji)'}`);
  console.log(`  Descripcion: ${descripcion}`);
  console.log('');

  const ok = (await rl.question('Guardar? (s/n): ')).trim().toLowerCase();
  if (ok !== 's' && ok !== 'si') {
    console.log('Cancelado. No se guardo nada.');
    return;
  }

  await prisma.product.create({
    data: {
      slug,
      name: nombre.toUpperCase(),
      price: precio,
      emoji,
      image: imagen,
      description: descripcion,
      category: categoria.id,
      tag: tag.toUpperCase(),
      specs: null,
    },
  });

  console.log('');
  console.log(`Guardado: ${nombre.toUpperCase()} (${fmt(precio)}) en ${categoria.nombre}.`);
  console.log('Recarga el catalogo (Ctrl+F5) y aparecera al final de su categoria.');
  console.log(`Para cambiarle el precio despues: CAMBIAR-PRECIO.bat con el codigo "${slug}".`);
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
