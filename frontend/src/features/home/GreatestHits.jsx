import { Link } from 'react-router-dom'
import Reveal from '../../components/ui/Reveal'
import HomeHeading from './HomeHeading'
import HitCard from './HitCard'
import { useT } from '../../i18n/useT'

const MAX_ITEMS = 8

// "Grandes éxitos": primero los destacados, luego el resto hasta completar 8.
export default function GreatestHits({ products, categories }) {
  const { t, tx } = useT()
  if (products.length === 0) return null
  const ordered = [...products.filter((p) => p.featured), ...products.filter((p) => !p.featured)].slice(0, MAX_ITEMS)
  const categoryName = (slug) => tx(categories.find((c) => c.slug === slug), 'name')

  return (
    <section id="exitos" className="bg-cloud px-5 md:px-10 py-20 md:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <HomeHeading eyebrow={t('hits.eyebrow')} title={t('hits.title')} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {ordered.map((product, i) => (
            <Reveal key={product.slug} delay={(i % 4) * 90} className="h-full">
              <HitCard product={product} categoryName={categoryName(product.category)} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/catalogo"
            className="inline-block rounded-full bg-ink px-10 py-4 font-heavy font-black uppercase text-white hover:bg-cosmos transition-colors"
          >
            {t('hits.viewAll')}
          </Link>
        </div>
      </div>
    </section>
  )
}
