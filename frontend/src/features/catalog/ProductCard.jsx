import { Link } from 'react-router-dom'
import { useCartStore } from '../cart/cart.store'
import { useCategories } from '../store/store.store'
import ProductImage from './ProductImage'
import PriceTag from './PriceTag'
import { discountPercent } from './pricing'
import { useT } from '../../i18n/useT'

// Tarjeta estilo "lineup" (sluggers.com): el producto (foto recortada, sin fondo)
// flota sobre un cielo estrellado dentro de un marco redondeado; debajo, el tipo en
// itálica y el nombre grande. La foto se mece con el scroll (.card-drift) y un destello
// cruza el marco al pasar el mouse.
export default function ProductCard({ product }) {
  const categories = useCategories()
  const add = useCartStore((state) => state.add)
  const { t, tx } = useT()
  const discount = discountPercent(product)
  const soldOut = product.stock === 0
  const label = tx(product, 'tag') ?? tx(categories.find((c) => c.slug === product.category), 'name')
  const href = `/producto/${product.slug}`

  return (
    <article className="group">
      <Link
        to={href}
        className="bg-starfield relative block aspect-[6/5] overflow-hidden rounded-3xl border border-white/80 transition-colors hover:border-glow"
      >
        {(discount > 0 || soldOut) && (
          <span className="absolute top-4 left-4 z-10 font-heavy font-black text-[11px] bg-white text-ink px-2.5 py-0.5 rounded-md">
            {soldOut ? t('cart.soldOut') : `-${discount}%`}
          </span>
        )}
        <div className="card-drift absolute inset-0 flex items-center justify-center">
          <ProductImage
            product={product}
            emojiClassName="text-7xl"
            className={`max-h-[72%] max-w-[78%] object-contain transition-transform duration-500 group-hover:scale-105 ${soldOut ? 'grayscale' : ''}`}
          />
        </div>
        <span className="lineup-shine" aria-hidden="true" />
      </Link>

      <div className="mt-6 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {label && <p className="font-heavy font-extrabold italic uppercase text-xs md:text-sm text-white/70">{label}</p>}
          <h3 className="mt-1 font-space uppercase text-base md:text-2xl text-white leading-tight">
            <Link to={href} className="hover:text-glow">
              {tx(product, 'name')}
            </Link>
          </h3>
          <div className="mt-1">
            <PriceTag product={product} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => add(product, 1)}
          disabled={soldOut}
          aria-label={t('card.addAria', { name: tx(product, 'name') })}
          className="mt-1 h-10 w-10 md:h-11 md:w-11 shrink-0 rounded-full border border-white/60 text-white text-2xl leading-none flex items-center justify-center hover:bg-white hover:border-white hover:text-ink transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          +
        </button>
      </div>
    </article>
  )
}
