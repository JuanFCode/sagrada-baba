// Crea (o promueve) el usuario ADMINISTRADOR del panel.
// Se usa con CREAR-ADMIN.bat. Escribe directo en la base de datos de Neon.
require('dotenv').config();
const readline = require('node:readline/promises');
const bcrypt = require('bcrypt');
const prisma = require('./src/lib/prisma');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

async function main() {
  console.log('');
  console.log('=== CREAR USUARIO ADMINISTRADOR ===');
  console.log('Con este correo y contrasena entraras al panel admin.');
  console.log('');

  let email = '';
  while (!/^\S+@\S+\.\S+$/.test(email)) {
    email = (await rl.question('Correo: ')).trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) console.log('  Correo invalido.');
  }

  let password = '';
  while (password.length < 8) {
    password = await rl.question('Contrasena (minimo 8 caracteres): ');
    if (password.length < 8) console.log('  Muy corta.');
  }

  const nombre = (await rl.question('Tu nombre [Enter = Admin]: ')).trim() || 'Admin';

  const hash = await bcrypt.hash(password, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: { password: hash, name: nombre, isAdmin: true },
    create: { email, password: hash, name: nombre, isAdmin: true },
  });

  console.log('');
  console.log(`Listo. Administrador: ${user.name} (${user.email})`);
  console.log('Ya puedes entrar al panel admin con ese correo y contrasena.');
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
