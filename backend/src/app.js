const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const authRoutes = require('./modules/auth/auth.routes');
const productsRoutes = require('./modules/products/products.routes');
const ordersRoutes = require('./modules/orders/orders.routes');
const categoriesRoutes = require('./modules/categories/categories.routes');
const bannersRoutes = require('./modules/banners/banners.routes');
const settingsRoutes = require('./modules/settings/settings.routes');
const subscribersRoutes = require('./modules/subscribers/subscribers.routes');
const uploadsRoutes = require('./modules/uploads/uploads.routes');
const { UPLOADS_DIR } = require('./lib/storage/local');
const storedFiles = require('./lib/storage/db');
const { notFound, errorHandler } = require('./middleware/error-handler');

const app = express();

app.disable('x-powered-by');
// Render/Netlify ponen un proxy delante: necesario para que el rate limit vea la IP real.
if (env.isProduction) app.set('trust proxy', 1);
app.use(cors({ origin: env.corsOrigins }));
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'sagrada-baba-api' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/banners', bannersRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/subscribers', subscribersRoutes);
app.use('/api/uploads', uploadsRoutes);

// Imágenes subidas desde el admin: del disco (STORAGE_DRIVER=local) o de la base (db).
// Con s3 las sirve el bucket.
if (env.STORAGE_DRIVER === 'local') {
  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '30d', immutable: true }));
}
if (env.STORAGE_DRIVER === 'db') {
  app.get('/uploads/*key', async (req, res, next) => {
    const file = await storedFiles.read(req.params.key.join('/'));
    if (!file) return next();
    res.set({ 'Content-Type': file.contentType, 'Cache-Control': 'public, max-age=31536000, immutable' });
    res.send(Buffer.from(file.data));
  });
}

app.use(notFound);
app.use(errorHandler);

module.exports = app;
