import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/format'
import Reveal from '../../components/ui/Reveal'
import SlimeEdge from '../../components/brand/SlimeEdge'
import HomeHeading from './HomeHeading'
import { useT } from '../../i18n/useT'

// Portadas compuestas para la línea (scripts/compose-category-covers.mjs). Una categoría
// nueva creada desde el admin usa su propia foto, o el fondo cósmico si no tiene.
const COVERS = new Set(['vape-nic', 'vape-thc', 'dest-thc', 'dest-nic', 'prerolls'])
const coverFor = (category) =>
  COVERS.has(category.slug) ? `categorias/${category.slug}.webp` : category.image || 'cosmos-hero.webp'

// 2 por fila en móvil, 3 en tablet y 5 en escritorio; la última fila queda centrada.
const ITEM = 'w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)]'
const SKELETON_COUNT = 5

function LineupCard({ category, index }) {
  const { t, tx } = useT()
  return (
    <Link
      to={`/categoria/${category.slug}`}
      className="group relative h-full flex flex-col rounded-[28px] bg-white p-3 md:p-4 shadow-[0_12px_34px_rgba(15,10,40,0.08)] ring-1 ring-transparent hover:ring-cosmos/30 hover:shadow-[0_26px_60px_rgba(107,43,217,0.32)] hover:-translate-y-2 transition-all duration-500"
    >
      <div className="relative aspect-square overflow-hidden rounded-[22px] bg-cloud">
        <div className="lineup-float absolute inset-0" style={{ animationDelay: `${-index * 1.3}s` }}>
          <img
            src={imageUrl(coverFor(category))}
            alt=""
            loading="lazy"
            width="800"
            height="800"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>
        <span className="lineup-shine" aria-hidden="true" />
        <span className="absolute top-3 left-3 rounded-full bg-white/85 backdrop-blur px-2.5 py-0.5 font-heavy font-black italic text-xs text-cosmos shadow">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="mt-5 px-1 font-heavy font-black italic uppercase text-lg md:text-2xl text-ink tracking-tight leading-none">
        {tx(category, 'name')}
      </h3>
      {category.description && (
        <p className="mt-2 px-1 text-sm text-zinc-500 leading-snug flex-1">{tx(category, 'description')}</p>
      )}
      <span className="mt-4 px-1 inline-block font-heavy font-extrabold uppercase text-sm text-cosmos transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-ink">
        {t('lineup.viewAll')}
      </span>
    </Link>
  )
}

// "La línea sagrada": una tarjeta por categoría. Sección destacada del inicio: la baba
// del logo cuelga del borde superior y gotea, y detrás flotan orbes de color.
// Mientras cargan las categorías muestra esqueletos del mismo alto (la página no salta).
export default function LineupSection({ categories, loaded = true }) {
  const { t } = useT()
  if (loaded && categories.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-cloud px-5 md:px-10 pt-36 md:pt-44 pb-20 md:pb-28">
      <SlimeEdge />
      <div className="orb-float pointer-events-none absolute -top-10 -left-32 h-[420px] w-[420px] rounded-full bg-fuchsia-300/40 blur-[110px]" />
      <div
        className="orb-float pointer-events-none absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full bg-cosmos/25 blur-[120px]"
        style={{ animationDelay: '-7s' }}
      />
      <div className="orb-float pointer-events-none absolute top-1/3 left-1/2 h-[300px] w-[300px] rounded-full bg-gold/25 blur-[110px]" style={{ animationDelay: '-3s' }} />

      <div className="relative max-w-7xl mx-auto">
        <HomeHeading eyebrow={t('lineup.eyebrow')} title={t('lineup.title')} />
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {categories.length === 0
            ? Array.from({ length: SKELETON_COUNT }, (_, i) => (
                <div key={i} className={`${ITEM} rounded-[28px] bg-white p-3 md:p-4`}>
                  <div className="skeleton aspect-square rounded-[22px]" />
                  <div className="skeleton mt-5 h-6 w-3/4 rounded-full" />
                  <div className="skeleton mt-3 h-10 rounded-xl" />
                  <div className="skeleton mt-4 h-4 w-1/3 rounded-full" />
                </div>
              ))
            : categories.map((category, i) => (
                <Reveal key={category.slug} variant="zoom" delay={i * 110} className={ITEM}>
                  <LineupCard category={category} index={i} />
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  )
}
