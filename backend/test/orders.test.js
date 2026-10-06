const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { api, prisma, createUser, createProduct, orderPayload, cleanup, auth } = require('./helpers');

let admin;
let customer;

before(async () => {
  admin = await createUser({ isAdmin: true });
  customer = await createUser();
});

after(cleanup);

test('crea pedido como invitado con precios de la base, no del cliente', async () => {
  const product = await createProduct({ price: 15000 });
  const res = await api()
    .post('/api/orders')
    .send(orderPayload([{ slug: product.slug, quantity: 2, price: 1 }]));

  assert.equal(res.status, 201);
  assert.equal(res.body.order.subtotal, 30000);
  assert.equal(res.body.order.items[0].price, 15000);
  assert.equal(res.body.order.status, 'PENDING');
  assert.equal(res.body.order.phone, '573140000000');
  assert.equal(res.body.order.userId, null);
  assert.ok(res.body.order.number >= 1001);
});

test('solo acepta transferencia bancaria (y la usa por defecto)', async () => {
  const product = await createProduct();
  const cash = await api()
    .post('/api/orders')
    .send(orderPayload([{ slug: product.slug, quantity: 1 }], { paymentMethod: 'CASH_ON_DELIVERY' }));
  assert.equal(cash.status, 400);

  const { paymentMethod, ...withoutMethod } = orderPayload([{ slug: product.slug, quantity: 1 }]);
  const res = await api().post('/api/orders').send(withoutMethod);
  assert.equal(res.status, 201);
  assert.equal(res.body.order.paymentMethod, 'BANK_TRANSFER');
  assert.equal(paymentMethod, 'BANK_TRANSFER');
});

test('junta líneas repetidas del mismo producto', async () => {
  const product = await createProduct();
  const res = await api()
    .post('/api/orders')
    .send(orderPayload([{ slug: product.slug, quantity: 1 }, { slug: product.slug, quantity: 2 }]));

  assert.equal(res.status, 201);
  assert.equal(res.body.order.items.length, 1);
  assert.equal(res.body.order.items[0].quantity, 3);
});

test('descuenta stock y rechaza si no alcanza', async () => {
  const product = await createProduct({ stock: 3 });

  const ok = await api().post('/api/orders').send(orderPayload([{ slug: product.slug, quantity: 2 }]));
  assert.equal(ok.status, 201);
  assert.equal((await prisma.product.findUnique({ where: { id: product.id } })).stock, 1);

  const tooMany = await api().post('/api/orders').send(orderPayload([{ slug: product.slug, quantity: 2 }]));
  assert.equal(tooMany.status, 409);
  assert.match(tooMany.body.error, /Solo quedan 1/);
});

test('un pedido fallido no descuenta stock de los demás productos (transacción)', async () => {
  const a = await createProduct({ stock: 5 });
  const b = await createProduct({ stock: 0 });
  const res = await api()
    .post('/api/orders')
    .send(orderPayload([{ slug: a.slug, quantity: 2 }, { slug: b.slug, quantity: 1 }]));

  assert.equal(res.status, 409);
  assert.equal((await prisma.product.findUnique({ where: { id: a.id } })).stock, 5);
});

test('pedidos concurrentes no venden más stock del que hay', async () => {
  const product = await createProduct({ stock: 1 });
  const results = await Promise.all(
    [1, 2, 3].map(() => api().post('/api/orders').send(orderPayload([{ slug: product.slug, quantity: 1 }])))
  );

  assert.equal(results.filter((r) => r.status === 201).length, 1);
  assert.equal((await prisma.product.findUnique({ where: { id: product.id } })).stock, 0);
});

test('rechaza productos inactivos, carrito vacío y sin confirmar edad', async () => {
  const hidden = await createProduct({ active: false });

  const inactive = await api().post('/api/orders').send(orderPayload([{ slug: hidden.slug, quantity: 1 }]));
  assert.equal(inactive.status, 400);

  const empty = await api().post('/api/orders').send(orderPayload([]));
  assert.equal(empty.status, 400);
  assert.equal(empty.body.error, 'El carrito está vacío.');

  const product = await createProduct();
  const noAge = await api()
    .post('/api/orders')
    .send(orderPayload([{ slug: product.slug, quantity: 1 }], { ageConfirmed: false }));
  assert.equal(noAge.status, 400);
  assert.match(noAge.body.error, /mayor de 18/);
});

test('usuario con sesión ve sus pedidos en /mine', async () => {
  const product = await createProduct();
  const created = await api()
    .post('/api/orders')
    .set(auth(customer.token))
    .send(orderPayload([{ slug: product.slug, quantity: 1 }]));
  assert.equal(created.body.order.userId, customer.user.id);

  const mine = await api().get('/api/orders/mine').set(auth(customer.token));
  assert.equal(mine.status, 200);
  assert.ok(mine.body.orders.some((o) => o.id === created.body.order.id));
});

test('seguimiento público exige número y teléfono correctos', async () => {
  const product = await createProduct();
  const { body } = await api().post('/api/orders').send(orderPayload([{ slug: product.slug, quantity: 1 }]));
  const { number } = body.order;

  assert.equal((await api().get(`/api/orders/track/${number}?phone=3140000000`)).status, 200);
  assert.equal((await api().get(`/api/orders/track/${number}?phone=+573140000000`)).status, 200);
  assert.equal((await api().get(`/api/orders/track/${number}?phone=3009999999`)).status, 404);
  assert.equal((await api().get(`/api/orders/track/${number}`)).status, 404);
  assert.equal((await api().get('/api/orders/track/abc?phone=3140000000')).status, 404);
});

test('flujo de estados: transiciones válidas, inválidas y cancelación devuelve stock', async () => {
  const product = await createProduct({ stock: 10 });
  const { body } = await api().post('/api/orders').send(orderPayload([{ slug: product.slug, quantity: 4 }]));
  const id = body.order.id;
  const setStatus = (status, token = admin.token) =>
    api().patch(`/api/orders/${id}/status`).set(auth(token)).send({ status });

  assert.equal((await setStatus('CONFIRMED', customer.token)).status, 403);
  assert.equal((await setStatus('DELIVERED')).status, 409);
  assert.equal((await setStatus('CONFIRMED')).status, 200);
  assert.equal((await prisma.product.findUnique({ where: { id: product.id } })).stock, 6);

  const cancelled = await setStatus('CANCELLED');
  assert.equal(cancelled.status, 200);
  assert.equal(cancelled.body.order.status, 'CANCELLED');
  assert.equal((await prisma.product.findUnique({ where: { id: product.id } })).stock, 10);

  assert.equal((await setStatus('PENDING')).status, 409);
});

test('admin lista, filtra y ve estadísticas; cliente no', async () => {
  assert.equal((await api().get('/api/orders').set(auth(customer.token))).status, 403);

  const list = await api().get('/api/orders?status=PENDING&pageSize=5').set(auth(admin.token));
  assert.equal(list.status, 200);
  assert.ok(list.body.orders.every((o) => o.status === 'PENDING'));
  assert.equal(list.body.pageSize, 5);

  const stats = await api().get('/api/orders/stats').set(auth(admin.token));
  assert.equal(stats.status, 200);
  assert.equal(typeof stats.body.stats.revenueTotal, 'number');
  assert.ok(Array.isArray(stats.body.stats.topProducts));
});
