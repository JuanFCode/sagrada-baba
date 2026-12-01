import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import { imageUrl } from '../../lib/format'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import SceneBanner from '../../components/layout/SceneBanner'
import StatusMessage from '../../components/ui/StatusMessage'
import Reveal from '../../components/ui/Reveal'
import ComingSoon from '../../components/ui/ComingSoon'
import { useCategories, useStore } from '../store/store.store'
import { listProducts } from './products.api'
import ProductGrid from './ProductGrid'
import { useT } from '../../i18n/useT'

// Etiquetas: claves `sort.<valor>` del diccionario.
const SORTS = ['default', 'newest', 'price_asc', 'price_desc']

export default function CategoryPage() {
  const { slug } = useParams()
  const categories = useCategories()
  const { t, tx } = useT()
  const storeLoaded = useStore((state) => state.loaded)
  const category = categories.find((c) => c.slug === slug)

  const [sort, setSort] = useState('default')
  const [brand, setBrand] = useState('')
  const { data: products, loading, error, reload } = useAsync(() => listProducts({ category: slug, sort }), [slug, sort])

  const brands = useMemo(() => [...new Set((products ?? []).map((p) => p.brand).filter(Boolean))].sort(), [products])
  const visible = brand ? (products ?? []).filter((p) => p.brand === brand) : products ?? []

  if (storeLoaded && !category) {
    return (
      <>
        <Header />
        <main className="min-h-screen px-6 py-24 text-center">
          <p className="text-bruma">{t('category.missing')}</p>
          <Link to="/" className="mt-4 inline-block font-impact tracking-widest text-brasa">
            {t('category.home')}
          </Link>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header overlay />
      <main className="min-h-screen bg-black">
        <SceneBanner dark eyebrow={t('category.eyebrow')} title={tx(category, 'name')} image={category?.image ? imageUrl(category.image) : undefined}>
          {category?.description && <p className="mt-4 max-w-xl text-white/85 text-lg font-semibold drop-shadow">{tx(category, 'description')}</p>}
        </SceneBanner>

        <section className="max-w-7xl mx-auto px-5 md:px-10 pt-6 pb-16">
          <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {brands.length > 1 &&
                ['', ...brands].map((b) => (
                  <button
                    key={b || 'all'}
                    onClick={() => setBrand(b)}
                    className={`rounded-full font-heavy font-bold text-xs px-4 py-2 border ${
                      brand === b ? 'border-lime bg-lime text-ink' : 'border-paper/20 text-bruma hover:text-paper'
                    }`}
                  >
                    {b || t('catalog.allBrands')}
                  </button>
                ))}
            </div>
            <label className="flex items-center gap-3 font-mono text-xs text-bruma">
              {t('category.sort')}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full bg-white/5 border border-paper/20 px-4 py-2 text-paper focus:outline-none focus:border-glow"
              >
                {SORTS.map((value) => (
                  <option key={value} value={value}>
                    {t(`sort.${value}`)}
                  </option>
                ))}
              </select>
            </label>
          </Reveal>

          <StatusMessage loading={loading} error={error} onRetry={reload} loadingText={t('category.loading')} />
          {products && visible.length === 0 && (brand ? <p className="text-bruma">{t('category.empty')}</p> : <ComingSoon category={category} />)}
          <ProductGrid products={visible} />
        </section>
      </main>
      <Footer />
    </>
  )
}
