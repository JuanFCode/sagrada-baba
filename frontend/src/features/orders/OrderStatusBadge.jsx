import { ORDER_STATUS } from './order-labels'
import { useT } from '../../i18n/useT'

export default function OrderStatusBadge({ status }) {
  const { t } = useT()
  const { className } = ORDER_STATUS[status] ?? { className: 'text-bruma border-bruma/30' }
  return (
    <span className={`inline-block border px-2 py-0.5 font-mono text-[11px] tracking-widest uppercase ${className}`}>
      {ORDER_STATUS[status] ? t(`status.${status}`) : status}
    </span>
  )
}
