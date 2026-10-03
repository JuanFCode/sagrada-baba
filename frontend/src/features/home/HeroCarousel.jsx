import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/format'

const AUTOPLAY_MS = 6000

function Cta({ banner }) {
  if (!banner.ctaLabel || !banner.ctaUrl) return null
  const className =
    'inline-block mt-8 font-impact tracking-widest text-lg bg-brasa text-void px-10 py-4 hover:bg-paper transition-colors'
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

// Carrusel principal: banners administrables, avance automático, flechas y puntos.
export default function HeroCarousel({ banners }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = banners.length

  useEffect(() => {
    if (count < 2 || paused) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [count, paused])

  if (count === 0) return null
  const go = (next) => setIndex((next + count) % count)

  return (
    <section
      className="relative h-[78vh] min-h-[520px] w-full overflow-hidden bg-void"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrusel"
    >
      {banners.map((banner, i) => (
        <div
          key={banner.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <img src={imageUrl(banner.image)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-void via-void/70 to-void/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />

          <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-24">
            <h1 className="font-impact text-6xl sm:text-7xl md:text-9xl leading-[0.85] tracking-wide text-paper max-w-4xl">
              {banner.title}
            </h1>
            {banner.subtitle && <p className="mt-5 max-w-xl text-lg md:text-xl text-bruma">{banner.subtitle}</p>}
            <div>
              <Cta banner={banner} />
            </div>
          </div>
        </div>
      ))}

      {count > 1 && (
        <>
          <div className="absolute bottom-8 right-6 md:right-10 flex items-center gap-3">
            <button aria-label="Anterior" onClick={() => go(index - 1)} className="h-11 w-11 border border-paper/30 text-paper hover:border-brasa hover:text-brasa">
              ←
            </button>
            <button aria-label="Siguiente" onClick={() => go(index + 1)} className="h-11 w-11 border border-paper/30 text-paper hover:border-brasa hover:text-brasa">
              →
            </button>
          </div>
          <div className="absolute bottom-10 left-6 md:left-10 flex gap-2">
            {banners.map((banner, i) => (
              <button
                key={banner.id}
                aria-label={`Ir al banner ${i + 1}`}
                onClick={() => go(i)}
                className={`h-1.5 transition-all ${i === index ? 'w-10 bg-brasa' : 'w-5 bg-paper/30 hover:bg-paper/60'}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
