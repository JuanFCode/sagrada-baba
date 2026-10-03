import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/format'

const AUTOPLAY_MS = 7000

function CtaButton({ banner }) {
  if (!banner.ctaLabel || !banner.ctaUrl) return null
  const className =
    'inline-flex items-center justify-center rounded-full bg-gradient-to-r from-white via-sky-100 to-white px-10 md:px-14 py-4 md:py-5 font-heavy font-black uppercase text-lg md:text-2xl text-ink shadow-xl hover:scale-105 transition-transform'
  return /^https?:\/\//.test(banner.ctaUrl) ? (
    <a href={banner.ctaUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {banner.ctaLabel}
    </a>
  ) : (
    <Link to={banner.ctaUrl} className={className}>
      {banner.ctaLabel}
    </Link>
  )
}

function Arrow({ direction, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === 'left' ? 'Anterior' : 'Siguiente'}
      className={`absolute top-1/2 -translate-y-1/2 ${direction === 'left' ? 'left-4 md:left-8' : 'right-4 md:right-8'} z-10 h-12 w-12 md:h-14 md:w-14 rounded-full bg-white text-ink shadow-lg flex items-center justify-center hover:scale-110 transition-transform`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
      </svg>
    </button>
  )
}

// Hero a pantalla completa con banners administrables.
// `subtitle` del banner se muestra como etiqueta píldora sobre el título.
export default function HeroCarousel({ banners }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = banners.length

  useEffect(() => {
    if (count < 2 || paused) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [count, paused])

  if (count === 0) return <section className="h-[100svh] min-h-[560px] bg-ink" />
  const go = (next) => setIndex((next + count) % count)

  return (
    <section
      className="relative h-[100svh] min-h-[560px] max-h-[1100px] w-full overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrusel"
    >
      {banners.map((banner, i) => (
        <div
          key={banner.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <img
            src={imageUrl(banner.image)}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[8000ms] ease-out ${i === index ? 'scale-105' : 'scale-100'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />

          <div className="absolute inset-x-0 bottom-0 px-6 md:px-16 lg:px-24 pb-16 md:pb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              {banner.subtitle && (
                <span className="inline-block -skew-x-6 rounded-lg bg-gradient-to-r from-lime via-lime to-yellow-300 px-4 md:px-5 py-1.5 font-heavy font-black italic uppercase text-base md:text-2xl text-ink shadow-lg">
                  {banner.subtitle}
                </span>
              )}
              <h1 className="mt-3 font-heavy font-black uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] max-w-5xl">
                {banner.title}
              </h1>
            </div>
            <div className="shrink-0">
              <CtaButton banner={banner} />
            </div>
          </div>
        </div>
      ))}

      {count > 1 && (
        <>
          <Arrow direction="left" onClick={() => go(index - 1)} />
          <Arrow direction="right" onClick={() => go(index + 1)} />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((banner, i) => (
              <button
                key={banner.id}
                aria-label={`Ir al banner ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
