import { formatPrice } from '../../lib/format'
import { PAYMENT_METHODS } from './order-labels'

// Resumen del pedido para enviar al negocio por WhatsApp.
export function orderWhatsappMessage(order) {
  const lines = order.items.map((item) => `• ${item.quantity} x ${item.productName} — ${formatPrice(item.subtotal)}`)
  const address = [order.address, order.neighborhood, order.city].filter(Boolean).join(', ')

  return [
    `Hola! Acabo de hacer el pedido *#${order.number}* 🛒`,
    '',
    ...lines,
    '',
    `*Total: ${formatPrice(order.total)}*${order.shippingFee === 0 ? ' (+ domicilio a convenir)' : ''}`,
    `Pago: ${PAYMENT_METHODS[order.paymentMethod]}`,
    order.paymentMethod === 'BANK_TRANSFER' ? 'Quedo atento a los datos para la transferencia.' : null,
    `Entrega: ${address}`,
    `A nombre de: ${order.customerName}`,
    order.notes ? `Notas: ${order.notes}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n')
}
