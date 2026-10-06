import { Link, Navigate, useLocation } from 'react-router-dom'
import { whatsappUrl } from '../../lib/config'
import { useSettings } from '../store/store.store'
import PageLayout from '../../components/layout/PageLayout'
import OrderDetails from './OrderDetails'
import { orderWhatsappMessage } from './whatsapp-message'
import { useT } from '../../i18n/useT'

export default function OrderConfirmationPage() {
  const order = useLocation().state?.order
  const { whatsappNumber } = useSettings()
  const { t } = useT()
  // Sin estado (ej. recargó la página): el pedido se consulta en seguimiento.
  if (!order) return <Navigate to="/seguimiento" replace />

  return (
    <PageLayout eyebrow={t('confirm.eyebrow')} title={t('confirm.title', { number: order.number })} width="md">
      <div className="flex flex-col gap-6">
        <p className="text-bruma">
          {t('confirm.lastStep')}
        </p>

        <a
          href={whatsappUrl(whatsappNumber, orderWhatsappMessage(order))}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full font-heavy font-extrabold uppercase text-center bg-glow text-white px-6 py-4 shadow-lg hover:brightness-110 transition"
        >
          {t('confirm.send')}
        </a>

        <OrderDetails order={order} />

        <p className="font-mono text-xs text-bruma">
          {t('confirm.keep')} <span className="text-paper">#{order.number}</span>{t('confirm.track1')}{' '}
          <Link to="/seguimiento" className="text-resina hover:text-paper">
            {t('confirm.trackLink')}
          </Link>{' '}
          {t('confirm.track2')}
        </p>
      </div>
    </PageLayout>
  )
}
