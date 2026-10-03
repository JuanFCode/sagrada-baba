import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAsync } from '../../lib/useAsync'
import StatusMessage from '../../components/ui/StatusMessage'
import { CATEGORIES } from './categories'
import { listProducts } from './products.api'
import ProductCard from './ProductCard'

gsap.registerPlugin(ScrollTrigger)

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].key)
  const [query, setQuery] = useState('')
  const { data: allProducts, loading, error, reload } = useAsync(listProducts)
  const gridRef = useRef(null)

  // Con búsqueda se ignora la categoría: busca en todo el catálogo.
  const products = useMemo(() => {
    const term = query.trim().toLowerCase()
    return (allProducts ?? []).filter((product) =>
      term ? product.name.toLowerCase().includes(term) : product.category === activeCategory
    )
  }, [allProducts, activeCategory, query])

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.product-card-item')
    if (!cards?.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [products])

  return (
    <section id="catalogo" className="relative bg-void px-6 md:px-10 py-24">
      <div className="max-w-7xl mx-auto">
        <p className="font-impact text-resina text-xs tracking-[0.3em] mb-3">EL ALTAR</p>
        <h2 className="font-display text-3xl md:text-5xl text-paper mb-10">Catálogo completo</h2>

        <input
          type="search"
          placeholder="Buscar producto…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full md:w-96 mb-6 bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
        />

        <div className="flex flex-wrap gap-3 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category.key}
              onClick={() => {
                setActiveCategory(category.key)
                setQuery('')
              }}
              className={`font-impact text-sm tracking-widest px-5 py-2 border transition-colors ${
                !query && activeCategory === category.key
                  ? 'border-brasa text-brasa'
                  : 'border-paper/20 text-bruma hover:border-paper/50 hover:text-paper'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando catálogo…" />
        {allProducts && products.length === 0 && (
          <p className="text-bruma">{query ? `No encontramos productos con “${query}”.` : 'No hay productos en esta categoría.'}</p>
        )}

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <div key={product.slug} className="product-card-item">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
