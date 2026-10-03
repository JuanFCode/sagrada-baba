import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import { formatPrice } from '../../lib/format'
import PageLayout from '../../components/layout/PageLayout'
import StatusMessage from '../../components/ui/StatusMessage'
import AddToCartButton from '../cart/AddToCartButton'
import QuantityInput from '../cart/QuantityInput'
import { MAX_QUANTITY } from '../cart/cart.store'
import { categoryLabel } from './categories'
import { getProduct } from './products.api'
import ProductImage from './ProductImage'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const { data: product, loading, error, reload } = useAsync(() => getProduct(slug), [slug])
  const [quantity, setQuantity] = useState(1)

  return (
    <PageLayout width="xl">
      <Link to="/#catalogo" className="font-mono text-xs text-bruma hover:text-paper">
        ← Volver al catálogo
      </Link>

      <div className="mt-8">
        <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando producto…" />
      </div>

      {product && (
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <div className="aspect-square flex items-center justify-center overflow-hidden border border-paper/10 bg-ritual/40">
            <ProductImage product={product} className="h-full w-full object-cover" emojiClassName="text-9xl" />
          </div>

          <div>
            <p className="font-impact text-resina text-xs tracking-[0.3em] mb-3">
              {categoryLabel(product.category).toUpperCase()}
              {product.tag && ` · ${product.tag}`}
            </p>
            <h1 className="font-display text-3xl md:text-5xl text-paper leading-tight">{product.name}</h1>
            <p className="mt-4 font-mono text-2xl text-brasa">{formatPrice(product.price)}</p>

            {product.stock != null && product.stock > 0 && product.stock <= 3 && (
              <p className="mt-2 font-mono text-xs text-resina">¡Últimas {product.stock} unidades!</p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {product.stock !== 0 && (
                <QuantityInput
                  value={quantity}
                  max={product.stock ?? MAX_QUANTITY}
                  onChange={(value) => setQuantity(Math.max(1, value))}
                />
              )}
              <AddToCartButton product={product} quantity={quantity} />
            </div>

            <p className="mt-8 text-bruma text-lg leading-relaxed">{product.description}</p>

            {product.specs && (
              <dl className="mt-10 grid grid-cols-2 gap-px bg-paper/10 border border-paper/10">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="bg-void p-4 last:odd:col-span-2">
                    <dt className="font-mono text-[11px] tracking-widest text-bruma uppercase">{key}</dt>
                    <dd className="mt-1 text-paper">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      )}
    </PageLayout>
  )
}
