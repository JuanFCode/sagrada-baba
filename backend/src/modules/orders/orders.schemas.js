const { z } = require('zod');

const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
// La tienda solo recibe transferencia (se paga antes del despacho). CASH_ON_DELIVERY
// sigue en la base para pedidos antiguos, pero ya no se acepta en pedidos nuevos.
const PAYMENT_METHODS = ['BANK_TRANSFER'];

const MAX_QUANTITY_PER_ITEM = 20;
const MAX_ITEMS_PER_ORDER = 30;

// Guarda solo dígitos: "+57 314 770-4404" -> "573147704404"
const phone = z
  .string({ error: 'El teléfono es obligatorio.' })
  .transform((v) => v.replace(/\D/g, ''))
  .pipe(z.string().min(7, 'Teléfono inválido.').max(15, 'Teléfono inválido.'));

const requiredText = (label, max) =>
  z.string({ error: `${label} es obligatorio.` }).trim().min(1, `${label} es obligatorio.`).max(max);

const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => v || null);

const createOrderSchema = z.object({
  customerName: requiredText('El nombre', 80),
  phone,
  email: z
    .union([z.literal(''), z.email({ error: 'Correo inválido.' })])
    .nullish()
    .transform((v) => v?.toLowerCase() || null),
  address: requiredText('La dirección', 200),
  city: requiredText('La ciudad', 80),
  neighborhood: optionalText(80),
  notes: optionalText(500),
  paymentMethod: z.enum(PAYMENT_METHODS, { error: 'Solo aceptamos transferencia bancaria.' }).default('BANK_TRANSFER'),
  ageConfirmed: z.literal(true, { error: 'Debes confirmar que eres mayor de 18 años.' }),
  items: z
    .array(
      z.object({
        slug: z.string().min(1),
        quantity: z.coerce
          .number()
          .int()
          .min(1, 'Cantidad inválida.')
          .max(MAX_QUANTITY_PER_ITEM, `Máximo ${MAX_QUANTITY_PER_ITEM} unidades por producto.`),
      }),
      { error: 'El carrito está vacío.' }
    )
    .min(1, 'El carrito está vacío.')
    .max(MAX_ITEMS_PER_ORDER, `Máximo ${MAX_ITEMS_PER_ORDER} productos distintos por pedido.`),
});

const updateStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES, { error: 'Estado inválido.' }),
});

const listOrdersQuerySchema = z.object({
  status: z.enum(ORDER_STATUSES).optional().catch(undefined),
  q: z.string().trim().max(80).optional().catch(undefined),
  page: z.coerce.number().int().min(1).default(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20).catch(20),
});

module.exports = {
  ORDER_STATUSES,
  PAYMENT_METHODS,
  createOrderSchema,
  updateStatusSchema,
  listOrdersQuerySchema,
};
