import { ORDER_STATUS } from './order-labels'

export default function OrderStatusBadge({ status }) {
  const { label, className } = ORDER_STATUS[status] ?? { label: status, className: 'text-bruma border-bruma/30' }
  return (
    <span className={`inline-block border px-2 py-0.5 font-mono text-[11px] tracking-widest uppercase ${className}`}>
      {label}
    </span>
  )
}
