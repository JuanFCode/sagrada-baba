const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { RUN, api, createUser, createProduct, orderPayload, cleanup, auth } = require('./helpers');

let admin;

before(async () => {
  admin = await createUser({ isAdmin: true });
});

after(cleanup);

test('productos inactivos no salen en el catálogo público', async () => {
  const hidden = await createProduct({ active: false });

  const list = await api().get('/api/products');
  assert.ok(!list.body.products.some((p) => p.slug === hidden.slug));
  assert.equal((await api().get(`/api/products/${hidden.slug}`)).status, 404);

  const adminList = await api().get('/api/products?includeInactive=true').set(auth(admin.token));
  assert.ok(adminList.body.products.some((p) => p.slug === hidden.slug));
  assert.equal((await api().get(`/api/products/${hidden.slug}`).set(auth(admin.token))).status, 200);
});

test('un token vencido no rompe el catálogo público', async () => {
  const res = await api().get('/api/products').set(auth('token-invalido'));
  assert.equal(res.status, 200);
});

test('admin crea un producto con galería de fotos', async () => {
  const res = await api()
    .post('/api/products')
    .set(auth(admin.token))
    .send({
      name: `${RUN} galeria`,
      price: 10000,
      description: 'Producto de prueba',
      category: 'vape-nic',
      image: 'portada.webp',
      images: ['foto-1.webp', 'foto-2.webp'],
    });

  assert.equal(res.status, 201);
  assert.deepEqual(res.body.product.images, ['foto-1.webp', 'foto-2.webp']);
});

test('admin edita stock y estado activo', async () => {
  const product = await createProduct();
  const res = await api()
    .put(`/api/products/${product.slug}`)
    .set(auth(admin.token))
    .send({ stock: '7', active: false });

  assert.equal(res.status, 200);
  assert.equal(res.body.product.stock, 7);
  assert.equal(res.body.product.active, false);

  const cleared = await api().put(`/api/products/${product.slug}`).set(auth(admin.token)).send({ stock: '' });
  assert.equal(cleared.body.product.stock, null);
});

test('no se puede borrar un producto con pedidos', async () => {
  const product = await createProduct();
  await api().post('/api/orders').send(orderPayload([{ slug: product.slug, quantity: 1 }]));

  const res = await api().delete(`/api/products/${product.slug}`).set(auth(admin.token));
  assert.equal(res.status, 409);
  assert.match(res.body.error, /desactívalo/);
});
