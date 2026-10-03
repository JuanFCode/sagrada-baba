import { Link } from 'react-router-dom'
import AddToCartButton from '../cart/AddToCartButton'
import ProductImage from './ProductImage'
import PriceTag from './PriceTag'
import { discountPercent } from './pricing'

export default function ProductCard({ product }) {
  const discount = discountPercent(product)
  const soldOut = product.stock === 0

  return (
    <article className="group relative flex flex-col border border-paper/10 bg-ritual/30 transition-colors hover:border-paper/30">
      <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5">
        {product.tag && (
          <span className="font-impact tracking-widest text-xs bg-resina text-void px-2 py-0.5 -rotate-2">{product.tag}</span>
        )}
        {discount > 0 && <span className="font-impact tracking-widest text-xs bg-brasa text-void px-2 py-0.5">-{discount}%</span>}
      </div>
      {soldOut && (
        <span className="absolute top-3 right-3 z-10 font-impact tracking-widest text-xs bg-void/80 text-paper px-2 py-0.5">
          AGOTADO
        </span>
      )}

      <Link to={`/producto/${product.slug}`} className="block">
        <div className="aspect-square flex items-center justify-center overflow-hidden bg-void/60">
          <ProductImage
            product={product}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${soldOut ? 'grayscale' : ''}`}
          />
        </div>
        <div className="px-4 pt-4">
          {product.brand && <p className="font-mono text-[11px] tracking-widest text-bruma uppercase">{product.brand}</p>}
          <h3 className="mt-1 font-impact text-xl md:text-2xl tracking-wide text-paper leading-tight">{product.name}</h3>
        </div>
      </Link>

      <div className="mt-auto px-4 pb-4 pt-2">
        <PriceTag product={product} />
        <AddToCartButton product={product} size="sm" className="mt-3 w-full" />
      </div>
    </article>
  )
}
