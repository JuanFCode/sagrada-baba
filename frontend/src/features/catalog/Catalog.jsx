import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import StatusMessage from '../../components/ui/StatusMessage'
import { useCategories } from '../store/store.store'
import SectionTitle from '../home/SectionTitle'
import { listProducts } from './products.api'
import ProductGrid from './ProductGrid'

const ALL = ''

// Catálogo completo (/catalogo): pestañas por categoría + búsqueda por nombre o marca.
export default function Catalog() {
  const categories = useCategories()
  const [activeCategory, setActiveCategory] = useState(ALL)
  const [query, setQuery] = useState('')
  const { data: allProducts, loading, error, reload } = useAsync(listProducts)
  const [searchParams] = useSearchParams()
  const searchRef = useRef(null)

  // /catalogo?buscar=1 (lupa del header) enfoca el buscador.
  useEffect(() => {
    if (searchParams.has('buscar')) searchRef.current?.focus()
  }, [searchParams])

  const products = useMemo(() => {
    const term = query.trim().toLowerCase()
    return (allProducts ?? []).filter((product) =>
      term
        ? `${product.name} ${product.brand ?? ''}`.toLowerCase().includes(term)
        : activeCategory === ALL || product.category === activeCategory
    )
  }, [allProducts, activeCategory, query])

  const tabs = [{ slug: ALL, name: 'Todo' }, ...categories]

  return (
    <section className="px-5 md:px-10 py-16 md:py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle eyebrow="LA TIENDA" title="TODO EL CATÁLOGO" />

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-10">
          <div className="flex flex-wrap gap-2 flex-1">
            {tabs.map((tab) => (
              <button
                key={tab.slug}
                onClick={() => {
                  setActiveCategory(tab.slug)
                  setQuery('')
                }}
                className={`font-impact text-base tracking-widest px-5 py-2 border transition-colors ${
                  !query && activeCategory === tab.slug
                    ? 'border-brasa bg-brasa text-void'
                    : 'border-paper/20 text-bruma hover:border-paper/50 hover:text-paper'
                }`}
              >
                {tab.name.toUpperCase()}
              </button>
            ))}
          </div>
          <input
            ref={searchRef}
            type="search"
            placeholder="Buscar producto o marca…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full lg:w-80 bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
          />
        </div>

        <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando catálogo…" />
        {allProducts && products.length === 0 && (
          <p className="text-bruma">{query ? `No encontramos productos con “${query}”.` : 'No hay productos en esta categoría.'}</p>
        )}

        <ProductGrid products={products} />
      </div>
    </section>
  )
}
