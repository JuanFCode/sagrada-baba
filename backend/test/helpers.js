// Utilidades para tests de integración. Usan la base de .env (local) y crean
// sus propios datos con un prefijo único, que se borran al terminar.
process.env.NODE_ENV = 'test';

const request = require('supertest');
const app = require('../src/app');
const prisma = require('../src/lib/prisma');
const { hashPassword } = require('../src/modules/auth/auth.service');

const RUN = `t${Date.now().toString(36)}`;
const api = () => request(app);

async function createUser({ isAdmin = false } = {}) {
  const email = `${RUN}-${isAdmin ? 'admin' : 'user'}-${Math.random().toString(36).slice(2, 7)}@test.local`;
  const password = 'password123';
  await prisma.user.create({ data: { email, name: 'Test', password: await hashPassword(password), isAdmin } });
  const res = await api().post('/api/auth/login').send({ email, password });
  return { token: res.body.token, user: res.body.user };
}

async function createProduct(overrides = {}) {
  return prisma.product.create({
    data: {
      slug: `${RUN}-${Math.random().toString(36).slice(2, 8)}`,
      name: `Producto ${RUN}`,
      price: 10000,
      description: 'Producto de prueba',
      category: 'vape-nic',
      ...overrides,
    },
  });
}

function orderPayload(items, overrides = {}) {
  return {
    customerName: 'Cliente Prueba',
    phone: '+57 314 000 0000',
    address: 'Calle 1 # 2-3',
    city: 'Bogotá',
    paymentMethod: 'CASH_ON_DELIVERY',
    ageConfirmed: true,
    items,
    ...overrides,
  };
}

async function cleanup() {
  const products = await prisma.product.findMany({ where: { slug: { startsWith: RUN } }, select: { id: true } });
  const productIds = products.map((p) => p.id);
  const items = await prisma.orderItem.findMany({ where: { productId: { in: productIds } }, select: { orderId: true } });
  await prisma.order.deleteMany({ where: { id: { in: items.map((i) => i.orderId) } } });
  await prisma.product.deleteMany({ where: { id: { in: productIds } } });
  await prisma.category.deleteMany({ where: { slug: { startsWith: RUN } } });
  await prisma.banner.deleteMany({ where: { title: { startsWith: RUN } } });
  await prisma.subscriber.deleteMany({ where: { email: { startsWith: RUN } } });
  await prisma.user.deleteMany({ where: { email: { startsWith: RUN } } });
  await prisma.$disconnect();
}

const auth = (token) => ({ Authorization: `Bearer ${token}` });

module.exports = { RUN, api, prisma, createUser, createProduct, orderPayload, cleanup, auth };
