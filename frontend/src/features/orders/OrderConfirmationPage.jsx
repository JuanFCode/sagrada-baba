import { Link, Navigate, useLocation } from 'react-router-dom'
import { whatsappUrl } from '../../lib/config'
import { useSettings } from '../store/store.store'
import PageLayout from '../../components/layout/PageLayout'
import OrderDetails from './OrderDetails'
import { orderWhatsappMessage } from './whatsapp-message'

export default function OrderConfirmationPage() {
  const order = useLocation().state?.order
  const { whatsappNumber } = useSettings()
  // Sin estado (ej. recargó la página): el pedido se consulta en seguimiento.
  if (!order) return <Navigate to="/seguimiento" replace />

  return (
    <PageLayout eyebrow="¡GRACIAS!" title={`Pedido #${order.number} recibido`} width="md">
      <div className="flex flex-col gap-6">
        <p className="text-bruma">
          Último paso: envíanos el pedido por WhatsApp para confirmar disponibilidad, costo de domicilio y hora de entrega.
        </p>

        <a
          href={whatsappUrl(whatsappNumber, orderWhatsappMessage(order))}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full font-heavy font-extrabold uppercase text-center bg-glow text-white px-6 py-4 shadow-lg hover:brightness-110 transition"
        >
          ENVIAR PEDIDO POR WHATSAPP
        </a>

        <OrderDetails order={order} />

        <p className="font-mono text-xs text-bruma">
          Guarda tu número de pedido <span className="text-paper">#{order.number}</span>. Puedes consultar su estado en{' '}
          <Link to="/seguimiento" className="text-resina hover:text-paper">
            seguimiento
          </Link>{' '}
          con tu número de celular.
        </p>
      </div>
    </PageLayout>
  )
}
