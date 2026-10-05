import { Link } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import { formatPrice } from '../../lib/format'
import StatusMessage from '../../components/ui/StatusMessage'
import { getOrderStats } from '../orders/orders.api'
import { ORDER_STATUS } from '../orders/order-labels'
import AdminLayout from './AdminLayout'

function StatCard({ label, value, highlight = false }) {
  return (
    <div className="rounded-3xl border border-paper/10 bg-ritual/30 p-5">
      <p className="font-mono text-[11px] tracking-widest text-bruma uppercase">{label}</p>
      <p className={`mt-2 font-impact text-3xl tracking-wide ${highlight ? 'text-brasa' : 'text-paper'}`}>{value}</p>
    </div>
  )
}

function Panel({ title, children }) {
  return (
    <section className="rounded-3xl border border-paper/10 bg-ritual/30 p-5">
      <h2 className="font-impact tracking-widest text-bruma mb-4">{title}</h2>
      {children}
    </section>
  )
}

export default function AdminDashboardPage() {
  const { data: stats, loading, error, reload } = useAsync(getOrderStats)
  const pending = stats?.ordersByStatus.PENDING ?? 0

  return (
    <AdminLayout title="Resumen">
      <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando resumen…" />

      {stats && (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Pendientes por atender" value={pending} highlight={pending > 0} />
            <StatCard label="Pedidos hoy" value={stats.ordersToday} />
            <StatCard label="Ventas del mes" value={formatPrice(stats.revenueMonth)} />
            <StatCard label="Ventas totales" value={formatPrice(stats.revenueTotal)} />
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <Panel title="PEDIDOS POR ESTADO">
              <ul className="space-y-2 text-sm">
                {Object.entries(ORDER_STATUS).map(([status, { label }]) => (
                  <li key={status} className="flex justify-between">
                    <span className="text-bruma">{label}</span>
                    <span className="font-mono text-paper">{stats.ordersByStatus[status] ?? 0}</span>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="MÁS VENDIDOS">
              {stats.topProducts.length === 0 ? (
                <p className="text-sm text-bruma">Aún no hay ventas.</p>
              ) : (
                <ol className="space-y-2 text-sm">
                  {stats.topProducts.map((product, index) => (
                    <li key={product.slug ?? index} className="flex justify-between gap-3">
                      <span className="text-paper truncate">
                        <span className="font-mono text-bruma">{index + 1}.</span> {product.name}
                      </span>
                      <span className="font-mono text-bruma whitespace-nowrap">{product.quantity} u.</span>
                    </li>
                  ))}
                </ol>
              )}
            </Panel>

            <Panel title="STOCK BAJO">
              {stats.lowStock.length === 0 ? (
                <p className="text-sm text-bruma">Todo en orden.</p>
              ) : (
                <ul className="space-y-2 text-sm">
                  {stats.lowStock.map((product) => (
                    <li key={product.slug} className="flex justify-between gap-3">
                      <span className="text-paper truncate">{product.name}</span>
                      <span className={`font-mono whitespace-nowrap ${product.stock === 0 ? 'text-brasa' : 'text-resina'}`}>
                        {product.stock === 0 ? 'agotado' : `${product.stock} u.`}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <Link to="/admin/productos" className="mt-4 inline-block font-mono text-xs text-resina hover:text-paper">
                Gestionar productos →
              </Link>
            </Panel>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
