import { formatDateTime, formatPrice } from '../../lib/format'
import OrderStatusBadge from './OrderStatusBadge'
import { useT } from '../../i18n/useT'

// Vista de un pedido: cabecera, productos, totales y datos de entrega.
// Se usa en confirmación, seguimiento, "mis pedidos" y el panel admin.
export default function OrderDetails({ order, actions = null }) {
  const { t, lang } = useT()
  return (
    <article className="rounded-3xl border border-paper/10 bg-ritual/30">
      <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-paper/10">
        <div>
          <p className="font-impact tracking-widest text-paper text-lg">{t('order.number', { number: order.number })}</p>
          <p className="font-mono text-xs text-bruma">{formatDateTime(order.createdAt, lang)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </header>

      <ul className="divide-y divide-paper/5 px-5">
        {order.items.map((item, index) => (
          <li key={`${item.slug ?? item.productName}-${index}`} className="flex justify-between gap-4 py-3 text-sm">
            <span className="text-paper">
              <span className="font-mono text-bruma">{item.quantity} ×</span> {item.productName}
            </span>
            <span className="font-mono text-paper whitespace-nowrap">{formatPrice(item.subtotal)}</span>
          </li>
        ))}
      </ul>

      <dl className="px-5 py-4 border-t border-paper/10 font-mono text-sm space-y-1">
        <div className="flex justify-between">
          <dt className="text-bruma">{t('order.subtotal')}</dt>
          <dd className="text-paper">{formatPrice(order.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-bruma">{t('order.shipping')}</dt>
          <dd className="text-paper">{order.shippingFee ? formatPrice(order.shippingFee) : t('order.shippingTbd')}</dd>
        </div>
        <div className="flex justify-between text-base pt-1">
          <dt className="text-paper">{t('order.total')}</dt>
          <dd className="text-brasa">{formatPrice(order.total)}</dd>
        </div>
      </dl>

      <div className="px-5 py-4 border-t border-paper/10 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
        <p>
          <span className="text-bruma">{t('order.customer')}</span>
          <span className="text-paper">{order.customerName}</span>
        </p>
        <p>
          <span className="text-bruma">{t('order.phone')}</span>
          <span className="text-paper">{order.phone}</span>
        </p>
        <p className="sm:col-span-2">
          <span className="text-bruma">{t('order.delivery')}</span>
          <span className="text-paper">{[order.address, order.neighborhood, order.city].filter(Boolean).join(', ')}</span>
        </p>
        <p>
          <span className="text-bruma">{t('order.payment')}</span>
          <span className="text-paper">{t(`payment.${order.paymentMethod}`)}</span>
        </p>
        {order.email && (
          <p>
            <span className="text-bruma">{t('order.email')}</span>
            <span className="text-paper">{order.email}</span>
          </p>
        )}
        {order.notes && (
          <p className="sm:col-span-2">
            <span className="text-bruma">{t('order.notes')}</span>
            <span className="text-paper">{order.notes}</span>
          </p>
        )}
      </div>

      {actions && <footer className="px-5 py-4 border-t border-paper/10">{actions}</footer>}
    </article>
  )
}
