import { Link } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import PageLayout from '../../components/layout/PageLayout'
import StatusMessage from '../../components/ui/StatusMessage'
import { listMyOrders } from './orders.api'
import OrderDetails from './OrderDetails'
import { useT } from '../../i18n/useT'

export default function MyOrdersPage() {
  const { data: orders, loading, error, reload } = useAsync(listMyOrders)
  const { t } = useT()

  return (
    <PageLayout eyebrow={t('myOrders.eyebrow')} title={t('myOrders.title')} width="md">
      <StatusMessage loading={loading} error={error} onRetry={reload} loadingText={t('myOrders.loading')} />

      {orders?.length === 0 && (
        <p className="text-bruma">
          {t('myOrders.empty')}{' '}
          <Link to="/catalogo" className="text-resina hover:text-paper">
            {t('cart.viewCatalog')}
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
