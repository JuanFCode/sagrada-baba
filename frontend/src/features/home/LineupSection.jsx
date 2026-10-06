import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/format'
import Reveal from '../../components/ui/Reveal'
import HomeHeading from './HomeHeading'
import { useT } from '../../i18n/useT'

// "La línea": una tarjeta por categoría, fondo claro, esquinas redondeadas y sombra.
export default function LineupSection({ categories }) {
  const { t, tx } = useT()
  if (categories.length === 0) return null

  return (
    <section className="bg-cloud px-5 md:px-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <HomeHeading eyebrow={t('lineup.eyebrow')} title={t('lineup.title')} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, i) => (
            <Reveal key={category.slug} delay={i * 90}>
              <Link
                to={`/categoria/${category.slug}`}
                className="group h-full flex flex-col rounded-3xl bg-white p-4 md:p-5 shadow-[0_10px_30px_rgba(15,10,40,0.08)] hover:shadow-[0_18px_40px_rgba(107,43,217,0.22)] hover:-translate-y-1 transition-all"
              >
                <div className="aspect-square overflow-hidden rounded-2xl bg-ink">
                  {/* Sin foto propia, la categoría usa el fondo cósmico de la marca. */}
                  <img
                    src={imageUrl(category.image || 'cosmos-hero.webp')}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="mt-5 font-heavy font-black italic uppercase text-xl md:text-2xl text-ink tracking-tight">
                  {tx(category, 'name')}
                </h3>
                {category.description && (
                  <p className="mt-2 text-sm text-zinc-500 leading-snug flex-1">{tx(category, 'description')}</p>
                )}
                <span className="mt-4 font-heavy font-extrabold uppercase text-sm text-cosmos group-hover:text-ink">
                  {t('lineup.viewAll')}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
