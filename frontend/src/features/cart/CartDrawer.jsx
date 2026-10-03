import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice } from '../../lib/format'
import Button from '../../components/ui/Button'
import ProductImage from '../catalog/ProductImage'
import Oracle from '../../components/brand/Oracle'
import QuantityInput from './QuantityInput'
import { MAX_QUANTITY, selectSubtotal, useCartStore } from './cart.store'

export default function CartDrawer() {
  const navigate = useNavigate()
  const { items, isOpen, close, setQuantity, remove } = useCartStore()
  const subtotal = useCartStore(selectSubtotal)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event) => event.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close])

  if (!isOpen) return null

  function goToCheckout() {
    close()
    navigate('/checkout')
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button aria-label="Cerrar carrito" className="absolute inset-0 bg-void/70 backdrop-blur-sm" onClick={close} />

      <aside
        role="dialog"
        aria-label="Carrito"
        className="relative h-full w-full max-w-md bg-ritual border-l border-paper/10 flex flex-col"
      >
        <header className="flex items-center justify-between px-6 py-5 border-b border-paper/10">
          <h2 className="font-display text-xl text-paper">Tu carrito</h2>
          <button onClick={close} className="font-mono text-sm text-bruma hover:text-paper">
            CERRAR ✕
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <Oracle className="h-44 w-auto" trackPointer={false} />
            <p className="text-bruma">Tu carrito está vacío. El oráculo espera tu ofrenda.</p>
            <Link to="/catalogo" onClick={close} className="font-impact tracking-widest text-sm text-resina hover:text-paper">
              VER CATÁLOGO
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-paper/10">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4 px-6 py-4">
                  <div className="h-20 w-20 shrink-0 flex items-center justify-center overflow-hidden bg-void">
                    <ProductImage product={item} className="h-full w-full object-cover" emojiClassName="text-3xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-paper text-sm leading-tight">{item.name}</p>
                    <p className="mt-1 font-mono text-xs text-brasa">{formatPrice(item.price)}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantityInput
                        value={item.quantity}
                        max={item.stock ?? MAX_QUANTITY}
                        onChange={(quantity) => setQuantity(item.slug, quantity)}
                      />
                      <button onClick={() => remove(item.slug)} className="font-mono text-[11px] text-bruma hover:text-brasa">
                        QUITAR
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-paper/10 px-6 py-5 flex flex-col gap-4">
              <div className="flex justify-between font-mono">
                <span className="text-bruma">Subtotal</span>
                <span className="text-paper">{formatPrice(subtotal)}</span>
              </div>
              <Button onClick={goToCheckout}>FINALIZAR PEDIDO</Button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
