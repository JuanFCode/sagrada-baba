const prisma = require('../../lib/prisma');
const HttpError = require('../../lib/http-error');
const settingsService = require('../settings/settings.service');

// A qué estados puede pasar un pedido desde cada estado.
const TRANSITIONS = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED', 'CANCELLED'],
  DELIVERED: [],
  CANCELLED: [],
};

const ORDER_INCLUDE = {
  items: {
    orderBy: { productName: 'asc' },
    include: { product: { select: { slug: true, image: true, emoji: true } } },
  },
};

function toPublicOrder(order) {
  return {
    id: order.id,
    number: order.number,
    status: order.status,
    paymentMethod: order.paymentMethod,
    customerName: order.customerName,
    phone: order.phone,
    email: order.email,
    address: order.address,
    city: order.city,
    neighborhood: order.neighborhood,
    notes: order.notes,
    subtotal: order.subtotal,
    shippingFee: order.shippingFee,
    total: order.total,
    userId: order.userId,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    items: order.items.map((item) => ({
      productName: item.productName,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
      slug: item.product?.slug ?? null,
      image: item.product?.image ?? null,
      emoji: item.product?.emoji ?? null,
    })),
  };
}

// Junta líneas repetidas del mismo producto: [{a,1},{a,2}] -> [{a,3}]
function mergeItems(items) {
  const bySlug = new Map();
  for (const { slug, quantity } of items) {
    bySlug.set(slug, (bySlug.get(slug) ?? 0) + quantity);
  }
  return [...bySlug].map(([slug, quantity]) => ({ slug, quantity }));
}

// Los precios SIEMPRE salen de la base, nunca del cliente.
async function create(data, user) {
  const { items, ageConfirmed, ...customer } = data;
  const lines = mergeItems(items);
  const { shippingFee } = await settingsService.getAll();

  const order = await prisma.$transaction(async (tx) => {
    const products = await tx.product.findMany({ where: { slug: { in: lines.map((l) => l.slug) } } });
    const bySlug = new Map(products.map((p) => [p.slug, p]));

    const orderItems = [];
    for (const line of lines) {
      const product = bySlug.get(line.slug);
      if (!product || !product.active) {
        throw HttpError.badRequest(`Un producto de tu carrito ya no está disponible (${line.slug}).`);
      }

      if (product.stock !== null) {
        // Descuento condicional: atómico aunque lleguen dos pedidos a la vez.
        const { count } = await tx.product.updateMany({
          where: { id: product.id, stock: { gte: line.quantity } },
          data: { stock: { decrement: line.quantity } },
        });
        if (count === 0) {
          throw HttpError.conflict(
            product.stock > 0
              ? `Solo quedan ${product.stock} unidades de ${product.name}.`
              : `${product.name} está agotado.`
          );
        }
      }

      orderItems.push({
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: line.quantity,
      });
    }

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return tx.order.create({
      data: {
        ...customer,
        userId: user?.id ?? null,
        subtotal,
        shippingFee,
        total: subtotal + shippingFee,
        items: { create: orderItems },
      },
      include: ORDER_INCLUDE,
    });
  });

  return toPublicOrder(order);
}

async function listForUser(userId) {
  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: ORDER_INCLUDE,
  });
  return orders.map(toPublicOrder);
}

// Seguimiento público: hay que conocer número Y teléfono.
// Se comparan los últimos 10 dígitos para tolerar el indicativo (+57).
async function track(number, phone) {
  const last10 = (value) => String(value ?? '').replace(/\D/g, '').slice(-10);
  const order = Number.isSafeInteger(number)
    ? await prisma.order.findUnique({ where: { number }, include: ORDER_INCLUDE })
    : null;
  if (!order || !last10(phone) || last10(order.phone) !== last10(phone)) {
    throw HttpError.notFound('No encontramos un pedido con ese número y teléfono.');
  }
  return toPublicOrder(order);
}

async function list({ status, q, page, pageSize }) {
  const search = q
    ? {
        OR: [
          ...(/^\d+$/.test(q) ? [{ number: Number(q) }, { phone: { contains: q } }] : []),
          { customerName: { contains: q, mode: 'insensitive' } },
        ],
      }
    : {};
  const where = { ...(status && { status }), ...search };

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: ORDER_INCLUDE,
    }),
    prisma.order.count({ where }),
  ]);

  return { orders: orders.map(toPublicOrder), total, page, pageSize };
}

async function getById(id) {
  const order = await prisma.order.findUnique({ where: { id }, include: ORDER_INCLUDE });
  if (!order) throw HttpError.notFound('Pedido no encontrado.');
  return toPublicOrder(order);
}

// Cancelar devuelve el stock de los productos con inventario.
async function updateStatus(id, status) {
  const order = await prisma.$transaction(async (tx) => {
    const current = await tx.order.findUnique({ where: { id }, include: { items: true } });
    if (!current) throw HttpError.notFound('Pedido no encontrado.');
    if (current.status === status) return tx.order.findUnique({ where: { id }, include: ORDER_INCLUDE });

    if (!TRANSITIONS[current.status].includes(status)) {
      throw HttpError.conflict(`No se puede pasar un pedido de ${current.status} a ${status}.`);
    }

    // Condicionado al estado leído: si otro admin lo cambió entre tanto, falla en vez de pisarlo.
    const { count } = await tx.order.updateMany({ where: { id, status: current.status }, data: { status } });
    if (count === 0) throw HttpError.conflict('El pedido cambió mientras lo editabas. Recarga e intenta de nuevo.');

    if (status === 'CANCELLED') {
      for (const item of current.items) {
        await tx.product.updateMany({
          where: { id: item.productId, stock: { not: null } },
          data: { stock: { increment: item.quantity } },
        });
      }
    }

    return tx.order.findUnique({ where: { id }, include: ORDER_INCLUDE });
  });

  return toPublicOrder(order);
}

const LOW_STOCK_THRESHOLD = 3;

async function stats() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const startOfMonth = new Date(startOfToday.getFullYear(), startOfToday.getMonth(), 1);
  const valid = { status: { not: 'CANCELLED' } };

  const [byStatus, revenueTotal, revenueMonth, ordersToday, top, lowStock] = await Promise.all([
    prisma.order.groupBy({ by: ['status'], _count: { _all: true } }),
    prisma.order.aggregate({ where: valid, _sum: { total: true } }),
    prisma.order.aggregate({ where: { ...valid, createdAt: { gte: startOfMonth } }, _sum: { total: true } }),
    prisma.order.count({ where: { createdAt: { gte: startOfToday } } }),
    prisma.orderItem.groupBy({
      by: ['productId'],
      where: { order: valid },
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5,
    }),
    prisma.product.findMany({
      where: { active: true, stock: { not: null, lte: LOW_STOCK_THRESHOLD } },
      orderBy: { stock: 'asc' },
      select: { slug: true, name: true, stock: true },
    }),
  ]);

  const topProducts = await prisma.product.findMany({
    where: { id: { in: top.map((t) => t.productId) } },
    select: { id: true, slug: true, name: true },
  });
  const names = new Map(topProducts.map((p) => [p.id, p]));

  return {
    ordersByStatus: Object.fromEntries(byStatus.map((s) => [s.status, s._count._all])),
    ordersToday,
    revenueTotal: revenueTotal._sum.total ?? 0,
    revenueMonth: revenueMonth._sum.total ?? 0,
    topProducts: top.map((t) => ({
      slug: names.get(t.productId)?.slug ?? null,
      name: names.get(t.productId)?.name ?? 'Producto eliminado',
      quantity: t._sum.quantity,
    })),
    lowStock,
  };
}

module.exports = { create, listForUser, track, list, getById, updateStatus, stats };
