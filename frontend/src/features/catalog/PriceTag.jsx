import { formatPrice } from '../../lib/format'
import { discountPercent } from './pricing'

// Precio actual + precio anterior tachado cuando hay oferta.
export default function PriceTag({ product, size = 'md' }) {
  const onSale = discountPercent(product) > 0
  const main = size === 'lg' ? 'text-3xl' : 'text-lg'

  return (
    <p className="flex items-baseline gap-3 font-mono">
      <span className={`${main} text-brasa`}>{formatPrice(product.price)}</span>
      {onSale && <s className="text-sm text-bruma">{formatPrice(product.compareAtPrice)}</s>}
    </p>
  )
}
