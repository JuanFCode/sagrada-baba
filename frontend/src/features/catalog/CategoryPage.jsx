import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import { imageUrl } from '../../lib/format'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import SceneBanner from '../../components/layout/SceneBanner'
import StatusMessage from '../../components/ui/StatusMessage'
import { useCategories, useStore } from '../store/store.store'
import { listProducts } from './products.api'
import ProductGrid from './ProductGrid'

const SORTS = [
  { value: 'default', label: 'Destacados' },
  { value: 'newest', label: 'Más nuevos' },
  { value: 'price_asc', label: 'Precio: menor a mayor' },
  { value: 'price_desc', label: 'Precio: mayor a menor' },
]

export default function CategoryPage() {
  const { slug } = useParams()
  const categories = useCategories()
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
          <p className="text-bruma">Esta categoría no existe.</p>
          <Link to="/" className="mt-4 inline-block font-impact tracking-widest text-brasa">
            VOLVER AL INICIO
          </Link>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header overlay />
      <main className="bg-void">
        <SceneBanner eyebrow="Categoría" title={category?.name} image={category?.image ? imageUrl(category.image) : undefined}>
          {category?.description && <p className="mt-4 max-w-xl text-white/85 text-lg font-semibold drop-shadow">{category.description}</p>}
        </SceneBanner>

        <section className="max-w-7xl mx-auto px-5 md:px-10 pt-6 pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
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
                    {b || 'Todas las marcas'}
                  </button>
                ))}
            </div>
            <label className="flex items-center gap-3 font-mono text-xs text-bruma">
              ORDENAR
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full bg-white/5 border border-paper/20 px-4 py-2 text-paper focus:outline-none focus:border-glow"
              >
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando productos…" />
          {products && visible.length === 0 && <p className="text-bruma">Pronto tendremos productos aquí.</p>}
          <ProductGrid products={visible} />
        </section>
      </main>
      <Footer />
    </>
  )
}
