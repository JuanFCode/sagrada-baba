import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/format'
import Oracle from '../../components/brand/Oracle'

const AUTOPLAY_MS = 7000
const WORD_STAGGER_MS = 90

function CtaButton({ banner, delay }) {
  if (!banner.ctaLabel || !banner.ctaUrl) return null
  const props = {
    className:
      'hero-pop inline-flex items-center justify-center rounded-full bg-gradient-to-r from-white via-sky-100 to-white px-10 md:px-14 py-4 md:py-5 font-heavy font-black uppercase text-lg md:text-2xl text-ink shadow-xl hover:scale-105 transition-transform',
    style: { animationDelay: `${delay}ms` },
  }
  return /^https?:\/\//.test(banner.ctaUrl) ? (
    <a href={banner.ctaUrl} target="_blank" rel="noopener noreferrer" {...props}>
      {banner.ctaLabel}
    </a>
  ) : (
    <Link to={banner.ctaUrl} {...props}>
      {banner.ctaLabel}
    </Link>
  )
}

function Arrow({ direction, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === 'left' ? 'Anterior' : 'Siguiente'}
      className={`absolute top-1/2 -translate-y-1/2 ${direction === 'left' ? 'left-4 md:left-8' : 'right-4 md:right-8'} z-20 h-12 w-12 md:h-14 md:w-14 rounded-full bg-white text-ink shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-transform`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
      </svg>
    </button>
  )
}

// Título que sube palabra por palabra (cada palabra en su propia "ventana").
function AnimatedTitle({ text }) {
  const words = text.split(' ')
  return (
    <h1 className="mt-3 font-heavy font-black uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tighter drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] max-w-5xl">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.22em] last:mr-0">
            <span className="hero-word inline-block" style={{ animationDelay: `${200 + i * WORD_STAGGER_MS}ms` }}>
              {word}
            </span>
          </span>
        ))}
      </span>
    </h1>
  )
}

// Hero a pantalla completa con banners administrables.
// - `subtitle` se muestra como etiqueta píldora; `showMascot` agrega al oráculo (personaje).
// - Parallax: el fondo y el personaje se desplazan en sentidos opuestos siguiendo el puntero.
export default function HeroCarousel({ banners }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const sectionRef = useRef(null)
  const count = banners.length

  useEffect(() => {
    if (count < 2 || paused) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [count, paused])

  function handlePointerMove(event) {
    const section = sectionRef.current
    if (!section || event.pointerType !== 'mouse') return
    const rect = section.getBoundingClientRect()
    section.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3))
    section.style.setProperty('--my', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3))
  }

  if (count === 0) return <section className="h-[100svh] min-h-[560px] bg-ink" />
  const go = (next) => setIndex((next + count) % count)

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] min-h-[560px] max-h-[1100px] w-full overflow-hidden bg-ink [--mx:0] [--my:0]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerMove={handlePointerMove}
      aria-roledescription="carrusel"
    >
      {banners.map((banner, i) => {
        const active = i === index
        const titleWords = banner.title.split(' ').length
        return (
          <div
            key={banner.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ${active ? 'opacity-100 hero-in' : 'opacity-0 pointer-events-none'}`}
          >
            {/* Fondo con parallax suave */}
            <div className="absolute -inset-8 transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*-24px),calc(var(--my)*-16px))]">
              <img
                src={imageUrl(banner.image)}
                alt=""
                className={`h-full w-full object-cover transition-transform duration-[8000ms] ease-out ${active ? 'scale-105' : 'scale-100'}`}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/30" />

            {banner.showMascot && (
              <div className="absolute left-1/2 -translate-x-1/2 top-[24%] h-[34vh] md:left-[54%] md:translate-x-0 md:top-[12%] md:h-[60vh] aspect-[400/480] [mask-image:linear-gradient(to_bottom,black_72%,transparent_96%)] transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*28px),calc(var(--my)*20px))]">
                <div className="hero-pop h-full" style={{ animationDelay: '500ms' }}>
                  <Oracle className="h-full w-full" />
                </div>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 z-10 px-6 md:px-16 lg:px-24 pb-16 md:pb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div>
                {banner.subtitle && (
                  <span className="hero-item inline-block -skew-x-6 rounded-lg bg-gradient-to-r from-lime via-lime to-yellow-300 px-4 md:px-5 py-1.5 font-heavy font-black italic uppercase text-base md:text-2xl text-ink shadow-lg">
                    {banner.subtitle}
                  </span>
                )}
                <AnimatedTitle text={banner.title} />
              </div>
              <div className="shrink-0">
                <CtaButton banner={banner} delay={300 + titleWords * WORD_STAGGER_MS} />
              </div>
            </div>
          </div>
        )
      })}

      {count > 1 && (
        <>
          <Arrow direction="left" onClick={() => go(index - 1)} />
          <Arrow direction="right" onClick={() => go(index + 1)} />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {banners.map((banner, i) => (
              <button
                key={banner.id}
                aria-label={`Ir al banner ${i + 1}`}
                onClick={() => go(i)}
                className={`relative h-2 overflow-hidden rounded-full transition-all ${i === index ? 'w-10 bg-white/30' : 'w-2 bg-white/50 hover:bg-white/80'}`}
              >
                {/* Barra de progreso del autoplay */}
                {i === index && (
                  <span
                    key={`${index}-${paused}`}
                    className={`absolute inset-y-0 left-0 bg-white ${paused ? 'w-full' : 'w-0 animate-[hero-progress_linear_forwards]'}`}
                    style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                  />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
