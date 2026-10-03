const productsService = require('./products.service');
const { CATEGORIES } = require('./products.schemas');

async function list(req, res) {
  const category = CATEGORIES.includes(req.query.category) ? req.query.category : undefined;
  const products = await productsService.list({ category });
  res.json({ products });
}

async function getOne(req, res) {
  const product = await productsService.getBySlug(req.params.slug);
  res.json({ product });
}

async function create(req, res) {
  const product = await productsService.create(req.body);
  res.status(201).json({ product });
}

async function update(req, res) {
  const product = await productsService.update(req.params.slug, req.body);
  res.json({ product });
}

async function remove(req, res) {
  await productsService.remove(req.params.slug);
  res.status(204).end();
}

module.exports = { list, getOne, create, update, remove };
