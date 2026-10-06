import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice, imageUrl } from '../../lib/format'
import Button from '../../components/ui/Button'
import ProductImage from '../catalog/ProductImage'
import { useSettings } from '../store/store.store'
import QuantityInput from './QuantityInput'
import { MAX_QUANTITY, selectSubtotal, useCartStore } from './cart.store'
import { useT } from '../../i18n/useT'

export default function CartDrawer() {
  const navigate = useNavigate()
  const { items, isOpen, close, setQuantity, remove } = useCartStore()
  const subtotal = useCartStore(selectSubtotal)
  const { heroCharacterImage } = useSettings()
  const { t, tx } = useT()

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
      <button aria-label={t('cart.close')} className="absolute inset-0 bg-void/70 backdrop-blur-sm" onClick={close} />

      <aside
        role="dialog"
        aria-label={t('cart.label')}
        className="relative h-full w-full max-w-md bg-ritual border-l border-paper/10 flex flex-col"
      >
        <header className="flex items-center justify-between px-6 py-5 border-b border-paper/10">
          <h2 className="font-impact text-xl text-paper">{t('cart.title')}</h2>
          <button onClick={close} className="font-heavy font-bold text-xs text-bruma hover:text-paper">
            {t('cart.closeBtn')}
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <img src={imageUrl(heroCharacterImage || 'personaje-principal.webp')} alt="" className="ritual-float h-48 w-auto drop-shadow-[0_18px_20px_rgba(0,0,0,0.4)]" />
            <p className="text-bruma">{t('cart.empty')}</p>
            <Link
              to="/catalogo"
              onClick={close}
              className="rounded-full bg-lime px-6 py-3 font-heavy font-extrabold uppercase text-sm text-ink hover:bg-white transition-colors"
            >
              {t('cart.viewCatalog')}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-paper/10">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4 px-6 py-4">
                  <div className="bg-starfield h-20 w-20 shrink-0 flex items-center justify-center overflow-hidden rounded-2xl">
                    <ProductImage product={item} className="h-full w-full object-contain p-1.5" emojiClassName="text-3xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-paper text-sm leading-tight">{tx(item, 'name')}</p>
                    <p className="mt-1 font-mono text-xs text-brasa">{formatPrice(item.price)}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantityInput
                        value={item.quantity}
                        max={item.stock ?? MAX_QUANTITY}
                        onChange={(quantity) => setQuantity(item.slug, quantity)}
                      />
                      <button onClick={() => remove(item.slug)} className="font-mono text-[11px] text-bruma hover:text-brasa">
                        {t('cart.remove')}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-paper/10 px-6 py-5 flex flex-col gap-4">
              <div className="flex justify-between font-mono">
                <span className="text-bruma">{t('cart.subtotal')}</span>
                <span className="text-paper">{formatPrice(subtotal)}</span>
              </div>
              <Button onClick={goToCheckout}>{t('cart.checkout')}</Button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
