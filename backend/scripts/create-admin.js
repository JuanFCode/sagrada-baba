// Crea (o promueve) el usuario administrador del panel.
//   Local:      npm run admin:create
//   Producción: npm run admin:create:prod
const readline = require('node:readline/promises');
const prisma = require('../src/lib/prisma');
const { hashPassword } = require('../src/modules/auth/auth.service');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value);

async function ask(question, isValid, errorMessage) {
  for (;;) {
    const answer = (await rl.question(question)).trim();
    if (isValid(answer)) return answer;
    console.log(`  ${errorMessage}`);
  }
}

async function main() {
  console.log('\n=== CREAR USUARIO ADMINISTRADOR ===\n');

  const email = (await ask('Correo: ', isEmail, 'Correo inválido.')).toLowerCase();
  const password = await ask('Contraseña (mínimo 8 caracteres): ', (p) => p.length >= 8, 'Muy corta.');
  const name = (await rl.question('Nombre [Enter = Admin]: ')).trim() || 'Admin';

  const hash = await hashPassword(password);
  const user = await prisma.user.upsert({
    where: { email },
    update: { password: hash, name, isAdmin: true },
    create: { email, password: hash, name, isAdmin: true },
  });

  console.log(`\nListo. Administrador: ${user.name} (${user.email})`);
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
