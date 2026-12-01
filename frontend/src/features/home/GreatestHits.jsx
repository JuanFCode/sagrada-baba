import { Link } from 'react-router-dom'
import Reveal from '../../components/ui/Reveal'
import SlimeEdge from '../../components/brand/SlimeEdge'
import HomeHeading from './HomeHeading'
import HitCard from './HitCard'
import { useT } from '../../i18n/useT'

const MAX_ITEMS = 8

// "Grandes éxitos": primero los destacados, luego el resto hasta completar 8.
// Mientras cargan los productos muestra esqueletos del mismo alto (la página no salta,
// y el enlace /#exitos del menú tiene a dónde ir desde el primer momento).
export default function GreatestHits({ products, categories, loading = false }) {
  const { t, tx } = useT()
  if (!loading && products.length === 0) return null
  const ordered = [...products.filter((p) => p.featured), ...products.filter((p) => !p.featured)].slice(0, MAX_ITEMS)
  const categoryName = (slug) => tx(categories.find((c) => c.slug === slug), 'name')

  return (
    <section id="exitos" className="relative overflow-hidden bg-cloud px-5 md:px-10 pt-36 md:pt-44 pb-20 md:pb-28 scroll-mt-20">
      <SlimeEdge />
      <div className="orb-float pointer-events-none absolute top-24 -right-32 h-[420px] w-[420px] rounded-full bg-fuchsia-300/35 blur-[110px]" />
      <div className="relative max-w-7xl mx-auto">
        <HomeHeading eyebrow={t('hits.eyebrow')} title={t('hits.title')} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.length === 0
            ? Array.from({ length: MAX_ITEMS }, (_, i) => (
                <div key={i} className="rounded-3xl bg-white p-3 md:p-4">
                  <div className="skeleton aspect-square rounded-2xl" />
                  <div className="skeleton mt-4 h-5 w-4/5 rounded-full" />
                  <div className="skeleton mt-4 h-10 rounded-full" />
                </div>
              ))
            : ordered.map((product, i) => (
                <Reveal key={product.slug} variant="zoom" delay={(i % 4) * 100} className="h-full">
                  <HitCard product={product} categoryName={categoryName(product.category)} />
                </Reveal>
              ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/catalogo"
            className="inline-block rounded-full bg-ink px-10 py-4 font-heavy font-black uppercase text-white hover:bg-cosmos hover:scale-105 transition-all"
          >
            {t('hits.viewAll')}
          </Link>
        </div>
      </div>
    </section>
  )
}
