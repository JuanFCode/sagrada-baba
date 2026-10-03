// Debe coincidir con los enums de backend/prisma/schema.prisma

export const ORDER_STATUS = {
  PENDING: { label: 'Pendiente', className: 'text-resina border-resina/40' },
  CONFIRMED: { label: 'Confirmado', className: 'text-glow border-glow/50' },
  SHIPPED: { label: 'En camino', className: 'text-paper border-paper/40' },
  DELIVERED: { label: 'Entregado', className: 'text-emerald-400 border-emerald-400/40' },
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

export const PAYMENT_METHODS = {
  CASH_ON_DELIVERY: 'Efectivo contra entrega',
  BANK_TRANSFER: 'Transferencia bancaria',
}
