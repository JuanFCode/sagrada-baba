import { useState } from 'react'
import Reveal from '../../components/ui/Reveal'
import HomeHeading from './HomeHeading'
import HitCard from './HitCard'
import { SIGNS, productForSign, signForDate } from './zodiac'
import { useT } from '../../i18n/useT'

const WHEEL_RADIUS = 44 // % del contenedor

// "Tu signo, tu ritual": rueda zodiacal; cada signo recomienda un producto distinto cada día.
// La rueda entra girando, sus aros rotan lento y el sol late; el producto recomendado
// entra de nuevo al cambiar de signo. Mientras cargan los productos la sección ya ocupa
// su lugar (con un esqueleto en vez de la tarjeta) para que la página no salte.
export default function ZodiacSection({ products, categories, loading = false }) {
  const { t, tx } = useT()
  const [selected, setSelected] = useState(() => signForDate())
  const product = productForSign(selected, products)
  const categoryName = tx(categories.find((c) => c.slug === product?.category), 'name')

  if (!loading && products.length === 0) return null

  return (
    <section className="bg-stars relative overflow-hidden bg-gradient-to-b from-ink via-[#160b38] to-ink px-5 md:px-10 py-20 md:py-28">
      <div className="orb-float pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-cosmos/40 blur-[120px]" />
      <div className="orb-float pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-fuchsia-600/25 blur-[120px]" style={{ animationDelay: '-6s' }} />

      <div className="relative max-w-6xl mx-auto">
        <HomeHeading dark eyebrow={t('zodiac.eyebrow')} title={t('zodiac.title')} />

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          {/* Rueda en escritorio, cuadrícula en móvil */}
          <Reveal variant="spin" className="relative mx-auto w-full max-w-[520px] aspect-square hidden sm:block">
            <div className="spin-slow-reverse absolute inset-[6%] rounded-full border border-dashed border-white/20" />
            <div className="spin-slow absolute inset-[20%] rounded-full border-2 border-dashed border-lime/35" />
            <div className="sun-pulse absolute inset-[30%] rounded-full bg-gradient-to-br from-gold via-amber-500 to-orange-700 flex flex-col items-center justify-center text-ink">
              <span className="text-6xl md:text-7xl leading-none">{selected.glyph}</span>
              <span className="mt-1 font-heavy font-black italic uppercase text-xl">{tx(selected, 'name')}</span>
              <span className="font-heavy font-bold text-xs uppercase opacity-70">{tx(selected, 'element')}</span>
            </div>
            {SIGNS.map((sign, i) => {
              const angle = (i * 30 - 90) * (Math.PI / 180)
              const active = sign.key === selected.key
              return (
                <button
                  key={sign.key}
                  onClick={() => setSelected(sign)}
                  aria-pressed={active}
                  aria-label={tx(sign, 'name')}
                  title={tx(sign, 'name')}
                  style={{ left: `${50 + WHEEL_RADIUS * Math.cos(angle)}%`, top: `${50 + WHEEL_RADIUS * Math.sin(angle)}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full text-2xl flex items-center justify-center transition-all ${
                    active ? 'bg-lime text-ink scale-125 shadow-[0_0_30px_rgba(214,255,61,0.6)]' : 'bg-white/10 text-white hover:bg-white/25 backdrop-blur'
                  }`}
                >
                  {sign.glyph}
                </button>
              )
            })}
          </Reveal>

          <div className="sm:hidden grid grid-cols-4 gap-2">
            {SIGNS.map((sign) => (
              <button
                key={sign.key}
                onClick={() => setSelected(sign)}
                aria-pressed={sign.key === selected.key}
                className={`rounded-2xl py-3 flex flex-col items-center ${sign.key === selected.key ? 'bg-lime text-ink' : 'bg-white/10 text-white'}`}
              >
                <span className="text-2xl leading-none">{sign.glyph}</span>
                <span className="mt-1 font-heavy font-bold text-[10px] uppercase">{tx(sign, 'name')}</span>
              </button>
            ))}
          </div>

          <Reveal variant="right" delay={150} className="text-white">
            <div key={selected.key} className="swap-in">
              <p className="font-heavy font-extrabold uppercase tracking-[0.2em] text-sm text-lime">{t('zodiac.today', { sign: tx(selected, 'name') })}</p>
              <p className="mt-3 font-heavy font-black italic text-2xl md:text-3xl leading-tight">“{tx(selected, 'ritual')}”</p>
            </div>
            {/* Alto mínimo: al cambiar de signo la tarjeta nueva no empuja la página */}
            <div className="mt-8 max-w-xs min-h-[420px]">
              {product ? (
                <div key={`${selected.key}-${product.slug}`} className="swap-in h-full">
                  <HitCard product={product} categoryName={categoryName} />
                </div>
              ) : (
                <div className="rounded-3xl bg-white/10 p-3 md:p-4">
                  <div className="skeleton-dark aspect-square rounded-2xl" />
                  <div className="skeleton-dark mt-4 h-5 w-4/5 rounded-full" />
                  <div className="skeleton-dark mt-4 h-10 rounded-full" />
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
