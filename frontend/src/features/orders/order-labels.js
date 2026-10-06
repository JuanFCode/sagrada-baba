// Debe coincidir con los enums de backend/prisma/schema.prisma

export const ORDER_STATUS = {
  PENDING: { label: 'Pendiente de pago', className: 'text-resina border-resina/40' },
  CONFIRMED: { label: 'Pago confirmado', className: 'text-glow border-glow/50' },
  SHIPPED: { label: 'Despachado', className: 'text-paper border-paper/40' },
  DELIVERED: { label: 'Entregado', className: 'text-sky-300 border-sky-300/40' },
  CANCELLED: { label: 'Cancelado', className: 'text-bruma border-bruma/30 line-through' },
}

// Siguientes estados posibles (igual que TRANSITIONS en orders.service.js)
export const NEXT_STATUSES = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED', 'CANCELLED'],
  DELIVERED: [],
  CANCELLED: [],
}

// La tienda solo recibe transferencia; CASH_ON_DELIVERY queda para pedidos antiguos.
export const PAYMENT_METHODS = {
  BANK_TRANSFER: 'Transferencia bancaria',
  CASH_ON_DELIVERY: 'Efectivo contra entrega',
}
