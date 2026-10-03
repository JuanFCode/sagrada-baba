import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import { imageUrl } from '../../lib/format'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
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
      <Header />
      <main className="bg-void">
        <section className="relative h-[38vh] min-h-[280px] overflow-hidden border-b border-paper/10">
          {category?.image && (
            <img src={imageUrl(category.image)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/20" />
          <div className="relative h-full max-w-7xl mx-auto px-5 md:px-10 flex flex-col justify-end pb-10">
            <p className="font-mono text-xs text-bruma">
              <Link to="/" className="hover:text-paper">
                Inicio
              </Link>{' '}
              / {category?.name}
            </p>
            <h1 className="mt-2 font-impact text-7xl md:text-9xl tracking-wide text-paper leading-[0.85]">
              {category?.name.toUpperCase()}
            </h1>
            {category?.description && <p className="mt-3 max-w-xl text-bruma text-lg">{category.description}</p>}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {brands.length > 1 &&
                ['', ...brands].map((b) => (
                  <button
                    key={b || 'all'}
                    onClick={() => setBrand(b)}
                    className={`font-mono text-xs px-3 py-1.5 border ${
                      brand === b ? 'border-brasa text-brasa' : 'border-paper/20 text-bruma hover:text-paper'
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
                className="bg-void border border-paper/20 px-3 py-2 text-paper focus:outline-none focus:border-glow"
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
