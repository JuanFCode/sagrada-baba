import { Link } from 'react-router-dom'
import { formatPrice } from '../../lib/format'
import ProductImage from '../catalog/ProductImage'
import { discountPercent } from '../catalog/pricing'
import { useCartStore } from '../cart/cart.store'
import { useT } from '../../i18n/useT'

// Tarjeta clara de producto para el inicio: badge de categoría, foto, nombre, precio y botón redondo.
export default function HitCard({ product, categoryName }) {
  const add = useCartStore((state) => state.add)
  const { t, tx } = useT()
  const soldOut = product.stock === 0
  const discount = discountPercent(product)

  return (
    <article className="group relative h-full flex flex-col rounded-3xl bg-white p-3 md:p-4 shadow-[0_10px_30px_rgba(15,10,40,0.08)] hover:shadow-[0_22px_48px_rgba(107,43,217,0.28)] hover:-translate-y-1.5 transition-all duration-300">
      <Link to={`/producto/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-ink">
          <ProductImage
            product={product}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${soldOut ? 'grayscale' : ''}`}
            emojiClassName="text-6xl"
          />
          {categoryName && (
            <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 font-heavy font-extrabold uppercase text-[10px] md:text-xs text-ink">
              {categoryName}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-3 right-3 -skew-x-6 rounded-md bg-lime px-2 py-0.5 font-heavy font-black italic text-xs text-ink">
              -{discount}%
            </span>
          )}
        </div>
        <h3 className="mt-4 px-1 font-heavy font-black uppercase text-base md:text-lg text-ink leading-tight tracking-tight">{tx(product, 'name')}</h3>
      </Link>
      <div className="mt-auto pt-2 px-1 flex items-center justify-between gap-2">
        <p className="font-heavy">
          <span className="font-extrabold text-cosmos text-base md:text-lg">{formatPrice(product.price)}</span>
          {discount > 0 && <s className="ml-2 text-xs text-zinc-400">{formatPrice(product.compareAtPrice)}</s>}
        </p>
        <button
          onClick={() => add(product)}
          disabled={soldOut}
          aria-label={soldOut ? t('hit.soldOut') : t('card.addAria', { name: tx(product, 'name') })}
          className="h-10 w-10 shrink-0 rounded-full bg-ink text-white font-heavy font-black text-xl flex items-center justify-center hover:bg-cosmos hover:rotate-90 active:scale-90 disabled:bg-zinc-300 transition-all duration-300"
        >
          {soldOut ? '×' : '+'}
        </button>
      </div>
    </article>
  )
}
