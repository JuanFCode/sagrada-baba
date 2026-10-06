import { useT } from '../../i18n/useT'

// Cinta de marcas en movimiento continuo (se duplica la lista para que el bucle no tenga corte).
export default function BrandMarquee({ brands }) {
  const { t } = useT()
  if (brands.length === 0) return null
  const loop = [...brands, ...brands]

  return (
    <section className="bg-white py-14 overflow-hidden border-y border-zinc-200" aria-label={t('brands.title')}>
      <p className="text-center font-heavy font-extrabold uppercase tracking-[0.2em] text-sm text-zinc-400 mb-8">{t('brands.title')}</p>
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {loop.map((brand, i) => (
          <span
            key={`${brand}-${i}`}
            aria-hidden={i >= brands.length}
            className="mx-10 md:mx-16 font-heavy font-black italic uppercase text-3xl md:text-5xl text-ink/80 whitespace-nowrap tracking-tighter"
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  )
}
