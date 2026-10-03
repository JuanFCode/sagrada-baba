import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import PageLayout from '../../components/layout/PageLayout'
import StatusMessage from '../../components/ui/StatusMessage'
import AddToCartButton from '../cart/AddToCartButton'
import QuantityInput from '../cart/QuantityInput'
import { MAX_QUANTITY } from '../cart/cart.store'
import { useCategories } from '../store/store.store'
import SectionTitle from '../home/SectionTitle'
import { getProduct, listProducts } from './products.api'
import PriceTag from './PriceTag'
import { discountPercent } from './pricing'
import ProductGallery from './ProductGallery'
import ProductGrid from './ProductGrid'

const RELATED_COUNT = 4

async function loadProductWithRelated(slug) {
  const product = await getProduct(slug)
  const sameCategory = await listProducts({ category: product.category })
  const related = sameCategory.filter((p) => p.slug !== slug).slice(0, RELATED_COUNT)
  return { product, related }
}

export default function ProductDetailPage() {
  const { slug } = useParams()
  const categories = useCategories()
  const { data, loading, error, reload } = useAsync(() => loadProductWithRelated(slug), [slug])
  const [quantity, setQuantity] = useState(1)
  const product = data?.product
  const category = categories.find((c) => c.slug === product?.category)

  return (
    <PageLayout width="full">
      <p className="font-mono text-xs text-bruma mb-8">
        <Link to="/" className="hover:text-paper">
          Inicio
        </Link>
        {category && (
          <>
            {' / '}
            <Link to={`/categoria/${category.slug}`} className="hover:text-paper">
              {category.name}
            </Link>
          </>
        )}
        {product && ` / ${product.name}`}
      </p>

      <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando producto…" />

      {product && (
        <>
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            <ProductGallery product={product} />

            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {product.tag && <span className="font-impact tracking-widest text-sm bg-resina text-void px-2 py-0.5">{product.tag}</span>}
                {discountPercent(product) > 0 && (
                  <span className="font-impact tracking-widest text-sm bg-brasa text-void px-2 py-0.5">
                    -{discountPercent(product)}%
                  </span>
                )}
              </div>
              {product.brand && <p className="font-mono text-xs tracking-widest text-bruma uppercase">{product.brand}</p>}
              <h1 className="mt-1 font-impact text-5xl md:text-7xl tracking-wide text-paper leading-[0.9]">{product.name}</h1>
              <div className="mt-5">
                <PriceTag product={product} size="lg" />
              </div>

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
                <AddToCartButton product={product} quantity={quantity} className="flex-1 sm:flex-none" />
              </div>

              <p className="mt-10 text-bruma text-lg leading-relaxed">{product.description}</p>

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

          {data.related.length > 0 && (
            <section className="mt-24">
              <SectionTitle
                title="TAMBIÉN TE PUEDE GUSTAR"
                linkTo={category ? `/categoria/${category.slug}` : undefined}
              />
              <ProductGrid products={data.related} />
            </section>
          )}
        </>
      )}
    </PageLayout>
  )
}
