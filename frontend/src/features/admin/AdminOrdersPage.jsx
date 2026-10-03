import { useState } from 'react'
import { useAsync } from '../../lib/useAsync'
import { whatsappUrl } from '../../lib/config'
import { formatDateTime, formatPrice } from '../../lib/format'
import Button from '../../components/ui/Button'
import StatusMessage from '../../components/ui/StatusMessage'
import { listOrders, updateOrderStatus } from '../orders/orders.api'
import { NEXT_STATUSES, ORDER_STATUS } from '../orders/order-labels'
import OrderDetails from '../orders/OrderDetails'
import OrderStatusBadge from '../orders/OrderStatusBadge'
import AdminLayout from './AdminLayout'
import { useNotice } from './useNotice'

const PAGE_SIZE = 20
const FILTERS = [{ value: '', label: 'Todos' }, ...Object.entries(ORDER_STATUS).map(([value, { label }]) => ({ value, label }))]

const ACTION_LABELS = {
  CONFIRMED: 'CONFIRMAR',
  SHIPPED: 'MARCAR EN CAMINO',
  DELIVERED: 'MARCAR ENTREGADO',
  CANCELLED: 'CANCELAR',
}

function customerWhatsappUrl(order) {
  return whatsappUrl(order.phone, `Hola ${order.customerName}! Te escribimos de Sagrada Baba sobre tu pedido #${order.number}.`)
}

export default function AdminOrdersPage() {
  const [filters, setFilters] = useState({ status: '', q: '', page: 1 })
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [notice, notify] = useNotice()

  const { data, loading, error, reload } = useAsync(
    () => listOrders({ ...filters, status: filters.status || undefined, q: filters.q || undefined, pageSize: PAGE_SIZE }),
    [filters]
  )
  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1

  function handleSearch(event) {
    event.preventDefault()
    setFilters((prev) => ({ ...prev, q: search.trim(), page: 1 }))
  }

  async function handleStatus(order, status) {
    if (status === 'CANCELLED' && !window.confirm(`¿Cancelar el pedido #${order.number}? Se devolverá el stock.`)) return
    try {
      await updateOrderStatus(order.id, status)
      notify(`Pedido #${order.number}: ${ORDER_STATUS[status].label}`)
      reload()
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  return (
    <AdminLayout title="Pedidos">
      <div className="flex flex-wrap gap-2 mb-4">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setFilters((prev) => ({ ...prev, status: filter.value, page: 1 }))}
            className={`font-impact text-xs tracking-widest px-4 py-2 border transition-colors ${
              filters.status === filter.value ? 'border-brasa text-brasa' : 'border-paper/20 text-bruma hover:text-paper'
            }`}
          >
            {filter.label.toUpperCase()}
          </button>
        ))}
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="search"
          placeholder="Buscar por número, nombre o teléfono…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
        />
        <Button type="submit" variant="outline">
          BUSCAR
        </Button>
      </form>

      {notice && (
        <p className={`mb-6 font-mono text-sm ${notice.type === 'error' ? 'text-brasa' : 'text-resina'}`}>{notice.text}</p>
      )}

      <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando pedidos…" />

      {data?.orders.length === 0 && <p className="text-bruma">No hay pedidos con esos filtros.</p>}

      <ul className="flex flex-col gap-3">
        {data?.orders.map((order) =>
          expanded === order.id ? (
            <li key={order.id}>
              <OrderDetails
                order={order}
                actions={
                  <div className="flex flex-wrap gap-2">
                    {NEXT_STATUSES[order.status].map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={status === 'CANCELLED' ? 'danger' : 'primary'}
                        onClick={() => handleStatus(order, status)}
                      >
                        {ACTION_LABELS[status]}
                      </Button>
                    ))}
                    <a
                      href={customerWhatsappUrl(order)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-impact tracking-widest text-xs px-3 py-2 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-void transition-colors"
                    >
                      WHATSAPP CLIENTE
                    </a>
                    <Button size="sm" variant="outline" className="ml-auto" onClick={() => setExpanded(null)}>
                      CERRAR
                    </Button>
                  </div>
                }
              />
            </li>
          ) : (
            <li key={order.id}>
              <button
                onClick={() => setExpanded(order.id)}
                className="w-full flex flex-wrap items-center gap-x-6 gap-y-1 p-4 text-left border border-paper/10 bg-ritual/30 hover:border-paper/30 transition-colors"
              >
                <span className="font-impact tracking-widest text-paper">#{order.number}</span>
                <OrderStatusBadge status={order.status} />
                <span className="text-paper flex-1 min-w-32 truncate">{order.customerName}</span>
                <span className="font-mono text-xs text-bruma">{formatDateTime(order.createdAt)}</span>
                <span className="font-mono text-brasa">{formatPrice(order.total)}</span>
              </button>
            </li>
          )
        )}
      </ul>

      {data && totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-8 font-mono text-sm">
          <Button size="sm" variant="outline" disabled={filters.page <= 1} onClick={() => setFilters((p) => ({ ...p, page: p.page - 1 }))}>
            ← ANTERIOR
          </Button>
          <span className="text-bruma">
            {filters.page} / {totalPages}
          </span>
          <Button size="sm" variant="outline" disabled={filters.page >= totalPages} onClick={() => setFilters((p) => ({ ...p, page: p.page + 1 }))}>
            SIGUIENTE →
          </Button>
        </div>
      )}
    </AdminLayout>
  )
}
