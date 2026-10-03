// Herramienta para ver y cambiar precios en la base de datos.
// Uso:
//   node cambiar-precio.js              -> muestra todos los productos
//   node cambiar-precio.js vn1 15000    -> cambia el precio de vn1 a $15.000
require('dotenv').config();
const prisma = require('./src/lib/prisma');

const fmt = (n) => '$' + Number(n).toLocaleString('es-CO');

async function listar() {
  const productos = await prisma.product.findMany({ orderBy: { createdAt: 'asc' } });
  if (productos.length === 0) {
    console.log('La base de datos esta vacia. Ejecuta primero INICIAR-BACKEND.bat');
    return;
  }
  console.log('');
  console.log('Codigo  | Precio actual | Producto');
  console.log('--------|---------------|--------------------------------');
  for (const p of productos) {
    console.log(`${p.slug.padEnd(7)} | ${fmt(p.price).padEnd(13)} | ${p.name}`);
  }
}

async function cambiar(slug, precioTexto) {
  const precio = parseInt(String(precioTexto || '').replace(/[^0-9]/g, ''), 10);
  if (!precio) {
    console.log('Precio invalido. Escribe solo numeros, por ejemplo: 15000');
    return;
  }

  const existente = await prisma.product.findUnique({ where: { slug } });
  if (!existente) {
    console.log(`No existe un producto con codigo "${slug}". Estos son los codigos:`);
    await listar();
    return;
  }

  const actualizado = await prisma.product.update({
    where: { slug },
    data: { price: precio },
  });

  console.log('');
  console.log(`Listo: ${actualizado.name}`);
  console.log(`  Precio anterior: ${fmt(existente.price)}`);
  console.log(`  Precio nuevo:    ${fmt(actualizado.price)}`);
  console.log('');
  console.log('Recarga la pagina del catalogo (Ctrl+F5) para ver el cambio.');
}

async function main() {
  const [slug, precio] = process.argv.slice(2);
  if (!slug) {
    await listar();
    return;
  }
  await cambiar(slug.trim().toLowerCase(), precio);
}

main()
  .catch((err) => {
    console.error('Error:', err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
