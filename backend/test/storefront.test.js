const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const sharp = require('sharp');
const { RUN, api, prisma, createUser, createProduct, orderPayload, cleanup, auth } = require('./helpers');

let admin;
let customer;

before(async () => {
  admin = await createUser({ isAdmin: true });
  customer = await createUser();
});

after(async () => {
  await prisma.setting.deleteMany({ where: { key: { in: ['shippingFee', 'crewImages'] } } });
  await cleanup();
});

test('categorías: CRUD admin, ocultas no salen y no se borran con productos', async () => {
  const created = await api()
    .post('/api/categories')
    .set(auth(admin.token))
    .send({ slug: `${RUN}-pods`, name: 'Pods', sortOrder: 9 });
  assert.equal(created.status, 201);

  assert.equal((await api().post('/api/categories').set(auth(customer.token)).send({ name: 'X' })).status, 403);

  const product = await createProduct({ category: `${RUN}-pods` });
  const blocked = await api().delete(`/api/categories/${RUN}-pods`).set(auth(admin.token));
  assert.equal(blocked.status, 409);

  await api().put(`/api/categories/${RUN}-pods`).set(auth(admin.token)).send({ active: false });
  const publicList = await api().get('/api/categories');
  assert.ok(!publicList.body.categories.some((c) => c.slug === `${RUN}-pods`));
  const products = await api().get('/api/products');
  assert.ok(!products.body.products.some((p) => p.slug === product.slug), 'productos de categoría oculta no salen');

  const adminList = await api().get('/api/categories?includeInactive=true').set(auth(admin.token));
  assert.equal(adminList.body.categories.find((c) => c.slug === `${RUN}-pods`).productCount, 1);
});

test('producto con categoría inexistente da 400', async () => {
  const res = await api()
    .post('/api/products')
    .set(auth(admin.token))
    .send({ name: `${RUN} x`, price: 1000, category: 'no-existe', description: 'd' });
  assert.equal(res.status, 400);
});

test('producto: marca, oferta, destacado y galería ordenada', async () => {
  const product = await createProduct({ price: 20000 });

  const badOffer = await api().put(`/api/products/${product.slug}`).set(auth(admin.token)).send({ compareAtPrice: 15000 });
  assert.equal(badOffer.status, 400);

  const res = await api()
    .put(`/api/products/${product.slug}`)
    .set(auth(admin.token))
    .send({ brand: 'Sagrada', compareAtPrice: '25000', featured: true, images: ['/a.webp', '/b.webp'] });
  assert.equal(res.status, 200);
  assert.deepEqual(res.body.product.images, ['/a.webp', '/b.webp']);
  assert.equal(res.body.product.compareAtPrice, 25000);

  const reordered = await api().put(`/api/products/${product.slug}`).set(auth(admin.token)).send({ images: ['/b.webp'] });
  assert.deepEqual(reordered.body.product.images, ['/b.webp']);

  const featured = await api().get('/api/products?featured=true&sort=price_desc');
  assert.ok(featured.body.products.every((p) => p.featured));
  const prices = featured.body.products.map((p) => p.price);
  assert.deepEqual(prices, [...prices].sort((a, b) => b - a));

  const byBrand = await api().get('/api/products?brand=sagrada');
  assert.ok(byBrand.body.products.some((p) => p.slug === product.slug));
});

test('banners: públicos solo activos, admin gestiona', async () => {
  const created = await api()
    .post('/api/banners')
    .set(auth(admin.token))
    .send({ title: `${RUN} promo`, image: 'logo-premium.jpeg', active: false });
  assert.equal(created.status, 201);

  const publicList = await api().get('/api/banners');
  assert.ok(!publicList.body.banners.some((b) => b.id === created.body.banner.id));

  const missingImage = await api().post('/api/banners').set(auth(admin.token)).send({ title: `${RUN} sin foto` });
  assert.equal(missingImage.status, 400);

  assert.equal((await api().delete(`/api/banners/${created.body.banner.id}`).set(auth(admin.token))).status, 204);
});

test('ajustes: defaults públicos y el domicilio se aplica a los pedidos', async () => {
  const defaults = await api().get('/api/settings');
  assert.equal(typeof defaults.body.settings.shippingFee, 'number');

  assert.equal((await api().put('/api/settings').set(auth(customer.token)).send({ shippingFee: 1 })).status, 403);
  assert.equal((await api().put('/api/settings').set(auth(admin.token)).send({ instagramUrl: 'no-es-url' })).status, 400);

  const updated = await api().put('/api/settings').set(auth(admin.token)).send({ shippingFee: '7000' });
  assert.equal(updated.body.settings.shippingFee, 7000);

  const crew = await api().put('/api/settings').set(auth(admin.token)).send({ crewImages: ['/a.webp', '/b.webp'] });
  assert.deepEqual(crew.body.settings.crewImages, ['/a.webp', '/b.webp']);
  assert.equal((await api().put('/api/settings').set(auth(admin.token)).send({ crewImages: ['1', '2', '3', '4'] })).status, 400);

  const product = await createProduct({ price: 10000 });
  const order = await api().post('/api/orders').send(orderPayload([{ slug: product.slug, quantity: 1 }]));
  assert.equal(order.body.order.shippingFee, 7000);
  assert.equal(order.body.order.total, 17000);
});

test('newsletter: suscripción idempotente y lista solo para admin', async () => {
  const email = `${RUN}@test.local`;
  assert.equal((await api().post('/api/subscribers').send({ email })).status, 201);
  assert.equal((await api().post('/api/subscribers').send({ email: email.toUpperCase() })).status, 201);
  assert.equal((await api().post('/api/subscribers').send({ email: 'malo' })).status, 400);

  assert.equal((await api().get('/api/subscribers').set(auth(customer.token))).status, 403);
  const list = await api().get('/api/subscribers').set(auth(admin.token));
  assert.equal(list.body.subscribers.filter((s) => s.email === email).length, 1);
});

test('subida de imágenes: convierte a WebP y valida', async () => {
  const png = await sharp({ create: { width: 3000, height: 2000, channels: 3, background: '#8b3ffb' } }).png().toBuffer();

  const res = await api().post('/api/uploads').set(auth(admin.token)).attach('file', png, 'foto.png');
  assert.equal(res.status, 201);
  assert.match(res.body.url, /\/uploads\/images\/\d{4}\/\d{2}\/[\w-]+\.webp$/);

  const served = await api().get(new URL(res.body.url).pathname);
  assert.equal(served.status, 200);
  const meta = await sharp(served.body).metadata();
  assert.equal(meta.format, 'webp');
  assert.equal(meta.width, 1600);

  const fake = await api().post('/api/uploads').set(auth(admin.token)).attach('file', Buffer.from('hola'), { filename: 'x.png', contentType: 'image/png' });
  assert.equal(fake.status, 400);

  const pdf = await api().post('/api/uploads').set(auth(admin.token)).attach('file', Buffer.from('%PDF'), { filename: 'x.pdf', contentType: 'application/pdf' });
  assert.equal(pdf.status, 400);

  assert.equal((await api().post('/api/uploads').set(auth(customer.token)).attach('file', png, 'foto.png')).status, 403);
});
