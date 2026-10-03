const ordersService = require('./orders.service');
const { listOrdersQuerySchema } = require('./orders.schemas');

async function create(req, res) {
  const order = await ordersService.create(req.body, req.user);
  res.status(201).json({ order });
}

async function listMine(req, res) {
  const orders = await ordersService.listForUser(req.user.id);
  res.json({ orders });
}

async function track(req, res) {
  const order = await ordersService.track(Number(req.params.number), req.query.phone);
  res.json({ order });
}

async function list(req, res) {
  const result = await ordersService.list(listOrdersQuerySchema.parse(req.query));
  res.json(result);
}

async function stats(req, res) {
  res.json({ stats: await ordersService.stats() });
}

async function getOne(req, res) {
  const order = await ordersService.getById(req.params.id);
  res.json({ order });
}

async function updateStatus(req, res) {
  const order = await ordersService.updateStatus(req.params.id, req.body.status);
  res.json({ order });
}

module.exports = { create, listMine, track, list, stats, getOne, updateStatus };
