import { Link } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import PageLayout from '../../components/layout/PageLayout'
import StatusMessage from '../../components/ui/StatusMessage'
import { listMyOrders } from './orders.api'
import OrderDetails from './OrderDetails'

export default function MyOrdersPage() {
  const { data: orders, loading, error, reload } = useAsync(listMyOrders)

  return (
    <PageLayout eyebrow="MI CUENTA" title="Mis pedidos" width="md">
      <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando pedidos…" />

      {orders?.length === 0 && (
        <p className="text-bruma">
          Aún no tienes pedidos.{' '}
          <Link to="/#catalogo" className="text-resina hover:text-paper">
            Ver catálogo
          </Link>
        </p>
      )}

      <div className="flex flex-col gap-6">
        {orders?.map((order) => (
          <OrderDetails key={order.id} order={order} />
        ))}
      </div>
    </PageLayout>
  )
}
