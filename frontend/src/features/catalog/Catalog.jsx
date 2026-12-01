import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import StatusMessage from '../../components/ui/StatusMessage'
import Reveal from '../../components/ui/Reveal'
import ComingSoon from '../../components/ui/ComingSoon'
import RiseWords from '../../components/ui/RiseWords'
import { useCategories } from '../store/store.store'
import { listProducts } from './products.api'
import ProductGrid from './ProductGrid'
import { useT } from '../../i18n/useT'

const ALL = ''
const STRAINS = ['HYBRID', 'INDICA', 'SATIVA']

// La etiqueta de cada orden es la clave `sort.<valor>` del diccionario.
const SORTS = {
  default: null,
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name, 'es'),
}

const pill = 'rounded-full border font-heavy font-extrabold uppercase text-sm px-5 py-2.5 transition-colors'
const pillOff = 'border-white/70 text-white hover:border-lime hover:text-lime'
const pillOn = 'border-white bg-white text-ink italic'

// Catálogo completo (/catalogo), estilo "lineup": título centrado, pestañas por
// categoría, contador de resultados y panel de filtros (búsqueda, tipo, marca y orden).
export default function Catalog() {
  const categories = useCategories()
  const { t, tx } = useT()
  const [activeCategory, setActiveCategory] = useState(ALL)
  const [query, setQuery] = useState('')
  const [brand, setBrand] = useState('')
  const [strain, setStrain] = useState('')
  const [sort, setSort] = useState('default')
  const [searchParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(searchParams.has('buscar'))
  const { data: allProducts, loading, error, reload } = useAsync(listProducts)
  const searchRef = useRef(null)

  // /catalogo?buscar=1 (lupa del header) abre los filtros y enfoca el buscador.
  useEffect(() => {
    if (searchParams.has('buscar')) {
      setFiltersOpen(true)
      searchRef.current?.focus()
    }
  }, [searchParams])

  const brands = useMemo(
    () => [...new Set((allProducts ?? []).map((p) => p.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es')),
    [allProducts]
  )

  const products = useMemo(() => {
    const term = query.trim().toLowerCase()
    const filtered = (allProducts ?? []).filter(
      (product) =>
        (activeCategory === ALL || product.category === activeCategory) &&
        (!brand || product.brand === brand) &&
        (!strain || product.tag === strain) &&
        (!term || `${product.name} ${product.brand ?? ''}`.toLowerCase().includes(term))
    )
    const compare = SORTS[sort]
    return compare ? [...filtered].sort(compare) : filtered
  }, [allProducts, activeCategory, brand, strain, query, sort])

  const tabs = [{ slug: ALL, name: t('catalog.all') }, ...categories]
  const activeFilters = [query.trim(), brand, strain, sort !== 'default'].filter(Boolean).length
  // Al cambiar de pestaña o filtro (no al escribir) la grilla entra de nuevo, escalonada.
  const gridKey = [activeCategory, brand, strain, sort].join('|')

  return (
    <section className="bg-stars relative overflow-hidden px-5 md:px-10 pt-32 md:pt-40 pb-20 md:pb-28">
      {/* Orbes de color que se deslizan a otro ritmo que la página */}
      <div className="parallax [--px:-80px] pointer-events-none absolute -top-20 -left-40 h-[460px] w-[460px]">
        <div className="orb-float h-full w-full rounded-full bg-cosmos/30 blur-[130px]" />
      </div>
      <div className="parallax [--px:-140px] pointer-events-none absolute top-[38%] -right-40 h-[420px] w-[420px]">
        <div className="orb-float h-full w-full rounded-full bg-fuchsia-500/20 blur-[130px]" style={{ animationDelay: '-6s' }} />
      </div>
      <div className="parallax [--px:-60px] pointer-events-none absolute bottom-[8%] left-[15%] h-[380px] w-[380px]">
        <div className="orb-float h-full w-full rounded-full bg-glow/20 blur-[120px]" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <Reveal variant="blur" className="hero-in text-center">
          <h1 className="font-space uppercase text-white text-4xl sm:text-5xl md:text-7xl leading-none">
            <RiseWords text={t('catalog.title')} glow />
          </h1>
          <span className="baba-line" aria-hidden="true">
            {[22, 61, 84].map((left, i) => (
              <span
                key={left}
                className="slime-drop is-sm"
                style={{ left: `${left}%`, '--drip-delay': `${1 + i * 2.2}s`, '--drip-duration': `${6.5 + i}s` }}
              />
            ))}
          </span>
        </Reveal>

        <Reveal delay={150} className="mt-12 md:mt-16 flex flex-col lg:flex-row lg:items-center gap-5">
          <div className="rise-stagger flex flex-wrap gap-2 md:gap-3 flex-1">
            {tabs.map((tab) => {
              const active = activeCategory === tab.slug
              return (
                <button key={tab.slug} onClick={() => setActiveCategory(tab.slug)} className={`${pill} ${active ? pillOn : pillOff}`}>
                  {/* La etiqueta se monta de nuevo al activarse y rebota */}
                  <span key={active ? 'on' : 'off'} className={active ? 'pill-pop inline-block' : undefined}>
                    {tx(tab, 'name')}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="flex items-center justify-between lg:justify-end gap-5 md:gap-6">
            {allProducts && (
              <p className="font-space uppercase text-white text-lg md:text-xl tracking-widest whitespace-nowrap" aria-live="polite">
                {/* El contador rebota al cambiar */}
                <span key={products.length} className="swap-in inline-block">
                  {t(products.length === 1 ? 'catalog.result' : 'catalog.results', { count: products.length })}
                </span>
              </p>
            )}
            <button
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              className={`${pill} ${filtersOpen ? pillOn : pillOff}`}
            >
              {t('catalog.filters')}{activeFilters > 0 && ` (${activeFilters})`}
            </button>
          </div>
        </Reveal>

        {filtersOpen && (
          <div className="swap-in mt-6 grid gap-5 rounded-3xl border border-white/20 bg-white/5 p-5 md:p-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="flex flex-col gap-4">
              <input
                ref={searchRef}
                type="search"
                placeholder={t('catalog.search')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full bg-black/40 border border-white/30 px-5 py-3 text-white placeholder:text-bruma focus:outline-none focus:border-lime"
              />
              <div className="flex flex-wrap gap-2">
                {['', ...STRAINS].map((s) => (
                  <button
                    key={s || 'all'}
                    onClick={() => setStrain(s)}
                    className={`rounded-full border px-4 py-1.5 font-heavy font-extrabold uppercase text-xs ${
                      strain === s ? 'border-white bg-white text-ink italic' : 'border-white/30 text-bruma hover:text-white'
                    }`}
                  >
                    {s || t('catalog.allTypes')}
                  </button>
                ))}
              </div>
              {brands.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {['', ...brands].map((b) => (
                    <button
                      key={b || 'all'}
                      onClick={() => setBrand(b)}
                      className={`rounded-full border px-4 py-1.5 font-heavy font-bold text-xs ${
                        brand === b ? 'border-lime bg-lime text-ink' : 'border-white/30 text-bruma hover:text-white'
                      }`}
                    >
                      {b || t('catalog.allBrands')}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-3 font-heavy font-bold text-xs uppercase text-bruma">
                {t('catalog.sort')}
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-full bg-black/40 border border-white/30 px-4 py-2.5 text-white normal-case focus:outline-none focus:border-lime"
                >
                  {Object.keys(SORTS).map((value) => (
                    <option key={value} value={value}>
                      {t(`sort.${value}`)}
                    </option>
                  ))}
                </select>
              </label>
              {activeFilters > 0 && (
                <button
                  onClick={() => {
                    setQuery('')
                    setBrand('')
                    setStrain('')
                    setSort('default')
                  }}
                  className="font-heavy font-bold text-xs uppercase text-lime hover:text-white"
                >
                  {t('catalog.clear')}
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mt-10 md:mt-14">
          <StatusMessage loading={loading} error={error} onRetry={reload} loadingText={t('catalog.loading')} />
          {allProducts && products.length === 0 &&
            (activeCategory !== ALL && activeFilters === 0 ? (
              <ComingSoon category={categories.find((c) => c.slug === activeCategory)} />
            ) : (
              <p className="text-bruma">{query ? t('catalog.noMatch', { query }) : t('catalog.noFilter')}</p>
            ))}
          <ProductGrid products={products} replayKey={gridKey} />
        </div>
      </div>
    </section>
  )
}
