import Reveal from '../../components/ui/Reveal'
import { useT } from '../../i18n/useT'

// Cinta de marcas en movimiento continuo (se duplica la lista para que el bucle no tenga corte).
export default function BrandMarquee({ brands }) {
  const { t } = useT()
  if (brands.length === 0) return null
  const loop = [...brands, ...brands]

  return (
    <section className="bg-white py-14 overflow-hidden border-y border-zinc-200" aria-label={t('brands.title')}>
      <Reveal variant="blur">
        <p className="text-center font-heavy font-extrabold uppercase tracking-[0.2em] text-sm text-zinc-400 mb-8">{t('brands.title')}</p>
      </Reveal>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((brand, i) => (
          <span
            key={`${brand}-${i}`}
            aria-hidden={i >= brands.length}
            className="mx-10 md:mx-16 font-heavy font-black italic uppercase text-3xl md:text-5xl text-ink/80 whitespace-nowrap tracking-tighter transition-all duration-300 hover:text-cosmos hover:scale-110 hover:-skew-x-6"
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  )
}
