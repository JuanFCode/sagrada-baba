import { selectCount, useCartStore } from './cart.store'

export default function CartButton() {
  const count = useCartStore(selectCount)
  const open = useCartStore((state) => state.open)

  return (
    <button
      onClick={open}
      aria-label={`Abrir carrito (${count} productos)`}
      className="relative px-3 py-2 border border-paper/20 text-paper hover:border-glow hover:text-glow transition-colors"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.76L20.5 8H6.2" />
        <circle cx="9" cy="20" r="1.3" />
        <circle cx="17" cy="20" r="1.3" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 flex items-center justify-center bg-brasa text-void text-[11px] font-bold rounded-full">
          {count}
        </span>
      )}
    </button>
  )
}
