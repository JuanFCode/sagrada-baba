import { useState } from 'react'
import HomeHeading from './HomeHeading'
import HitCard from './HitCard'
import { SIGNS, productForSign, signForDate } from './zodiac'
import { useT } from '../../i18n/useT'

const WHEEL_RADIUS = 44 // % del contenedor

// "Tu signo, tu ritual": rueda zodiacal; cada signo recomienda un producto distinto cada día.
export default function ZodiacSection({ products, categories }) {
  const { t, tx } = useT()
  const [selected, setSelected] = useState(() => signForDate())
  const product = productForSign(selected, products)
  const categoryName = tx(categories.find((c) => c.slug === product?.category), 'name')

  if (products.length === 0) return null

  return (
    <section className="bg-stars relative overflow-hidden bg-gradient-to-b from-ink via-[#160b38] to-ink px-5 md:px-10 py-20 md:py-28">
      <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-cosmos/40 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-fuchsia-600/25 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto">
        <HomeHeading dark eyebrow={t('zodiac.eyebrow')} title={t('zodiac.title')} />

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          {/* Rueda en escritorio, cuadrícula en móvil */}
          <div className="relative mx-auto w-full max-w-[520px] aspect-square hidden sm:block">
            <div className="absolute inset-[6%] rounded-full border border-white/15" />
            <div className="absolute inset-[20%] rounded-full border border-dashed border-lime/30" />
            <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-gold via-amber-500 to-orange-700 shadow-[0_0_80px_rgba(255,184,28,0.45)] flex flex-col items-center justify-center text-ink">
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
          </div>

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

          <div className="text-white">
            <p className="font-heavy font-extrabold uppercase tracking-[0.2em] text-sm text-lime">{t('zodiac.today', { sign: tx(selected, 'name') })}</p>
            <p className="mt-3 font-heavy font-black italic text-2xl md:text-3xl leading-tight">“{tx(selected, 'ritual')}”</p>
            {product && (
              <div className="mt-8 max-w-xs">
                <HitCard product={product} categoryName={categoryName} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
