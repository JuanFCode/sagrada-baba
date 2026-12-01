import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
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
import Reveal from '../../components/ui/Reveal'
import ProductGrid from './ProductGrid'
import { useT } from '../../i18n/useT'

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
  const { t, tx } = useT()
  const { data, loading, error, reload } = useAsync(() => loadProductWithRelated(slug), [slug])
  const [quantity, setQuantity] = useState(1)
  const product = data?.product
  const category = categories.find((c) => c.slug === product?.category)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-black px-5 md:px-10 pt-10 pb-24">
        <div className="max-w-7xl mx-auto">
          <p className="font-heavy text-sm text-white/60 mb-8">
            <Link to="/" className="hover:text-white">
              {t('crumb.home')}
            </Link>
            {category && (
              <>
                {' > '}
                <Link to={`/categoria/${category.slug}`} className="text-white hover:text-lime">
                  {tx(category, 'name')}
                </Link>
              </>
            )}
            {product && ` > ${tx(product, 'name')}`}
          </p>

          <StatusMessage loading={loading} error={error} onRetry={reload} loadingText={t('product.loading')} />

          {product && (
            <>
              <div className="grid md:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14">
                <Reveal variant="left">
                  <ProductGallery product={product} />
                </Reveal>

                <Reveal variant="right" delay={150}>
                  <div className="flex flex-wrap items-center gap-2">
                    {product.tag && (
                      <span className="rounded-xl border-2 border-white px-4 py-1 font-heavy font-black italic uppercase text-lg md:text-xl text-white tracking-wide">
                        {tx(product, 'tag')}
                      </span>
                    )}
                    {discountPercent(product) > 0 && (
                      <span className="rounded-xl bg-brasa px-3 py-1.5 font-heavy font-black text-sm text-ink">-{discountPercent(product)}%</span>
                    )}
                  </div>
                  {product.brand && <p className="mt-5 font-heavy font-bold uppercase text-xs tracking-widest text-white/60">{product.brand}</p>}
                  <h1 className="mt-1 font-space uppercase text-4xl md:text-6xl text-white leading-[0.95]">{tx(product, 'name')}</h1>
                  <div className="mt-5">
                    <PriceTag product={product} size="lg" />
                  </div>

                  {product.stock != null && product.stock > 0 && product.stock <= 3 && (
                    <p className="mt-2 font-heavy font-bold text-xs text-lime">{t('product.lastUnits', { count: product.stock })}</p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    {product.stock !== 0 && (
                      <QuantityInput
                        value={quantity}
                        max={product.stock ?? MAX_QUANTITY}
                        onChange={(value) => setQuantity(Math.max(1, value))}
                      />
                    )}
                    <AddToCartButton product={product} quantity={quantity} className="flex-1 sm:flex-none" />
                  </div>

                  <p className="mt-8 max-w-xl whitespace-pre-line text-white/85 text-lg leading-relaxed">{tx(product, 'description')}</p>

                  {product.specs && <StatsTable specs={tx(product, 'specs')} />}
                </Reveal>
              </div>

              {data.related.length > 0 && (
                <section className="mt-24">
                  <Reveal variant="blur">
                    <SectionTitle
                      title={t('product.related')}
                      linkTo={category ? `/categoria/${category.slug}` : undefined}
                    />
                  </Reveal>
                  <ProductGrid products={data.related} />
                </section>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

// Tabla "STATS" (estilo sluggers.com): pestaña con degradado y filas etiqueta | valor.
function StatsTable({ specs }) {
  const { t } = useT()
  return (
    <div className="mt-10 max-w-xl">
      <span className="inline-block rounded-t-2xl bg-gradient-to-r from-yellow-200 via-pink-300 to-fuchsia-400 px-6 pt-2 pb-1.5 font-space uppercase text-xl text-ink">
        {t('product.stats')}
      </span>
      <dl className="overflow-hidden rounded-2xl rounded-tl-none border-2 border-white/80">
        {Object.entries(specs).map(([key, value]) => (
          <div key={key} className="grid grid-cols-[42%_1fr] border-t border-white/30 first:border-t-0">
            <dt className="bg-gradient-to-r from-slate-200 via-slate-100 to-slate-300 px-5 py-4 font-heavy font-black italic uppercase text-sm md:text-base text-ink">
              {key}
            </dt>
            <dd className="bg-black px-5 py-4 font-heavy font-black italic uppercase text-sm md:text-base tracking-wide text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
