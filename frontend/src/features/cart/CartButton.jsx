import { selectCount, useCartStore } from './cart.store'
import { useT } from '../../i18n/useT'

export default function CartButton() {
  const count = useCartStore(selectCount)
  const open = useCartStore((state) => state.open)
  const { t } = useT()

  return (
    <button onClick={open} aria-label={t('cart.open', { count })} className="relative text-white hover:text-lime transition-colors">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.76L20.5 8H6.2" />
        <circle cx="9" cy="20" r="1.3" />
        <circle cx="17" cy="20" r="1.3" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-2 -right-2.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-lime text-ink font-heavy font-black text-[11px]">
          {count}
        </span>
      )}
    </button>
  )
}
