import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/format'
import HeroCrew from './HeroCrew'
import { useT } from '../../i18n/useT'

const AUTOPLAY_MS = 7000
const WORD_STAGGER_MS = 90
const VIDEO_RE = /\.(mp4|webm)$/i

// Fondo del banner: imagen, o video (mp4/webm) en bucle y sin sonido. El póster del
// video es la imagen .webp con el mismo nombre. Al activarse el slide arranca desde 0
// y reporta su duración para que el autoplay espere a que termine.
function BannerMedia({ src, active, onDuration }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active) {
      video.currentTime = 0
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [active])

  const className = `h-full w-full object-cover transition-transform duration-[8000ms] ease-out ${active ? 'scale-105' : 'scale-100'}`
  if (!VIDEO_RE.test(src)) return <img src={src} alt="" className={className} />

  return (
    <video
      ref={videoRef}
      src={src}
      poster={src.replace(VIDEO_RE, '.webp')}
      muted
      loop
      playsInline
      preload={active ? 'auto' : 'metadata'}
      onLoadedMetadata={(event) => onDuration(event.currentTarget.duration * 1000)}
      className={className}
    />
  )
}

// Con la escena del ritual, el botón late con un aura lila (ritual-cta).
function CtaButton({ banner, delay }) {
  const { tx } = useT()
  if (!banner.ctaLabel || !banner.ctaUrl) return null
  const props = {
    className: `hero-pop relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-white via-sky-100 to-white px-10 md:px-14 py-4 md:py-5 font-heavy font-black uppercase text-lg md:text-2xl text-ink shadow-xl hover:scale-105 transition-transform ${
      banner.showMascot ? 'ritual-cta' : ''
    }`,
    style: { animationDelay: `${delay}ms` },
  }
  return /^https?:\/\//.test(banner.ctaUrl) ? (
    <a href={banner.ctaUrl} target="_blank" rel="noopener noreferrer" {...props}>
      {tx(banner, 'ctaLabel')}
    </a>
  ) : (
    <Link to={banner.ctaUrl} {...props}>
      {tx(banner, 'ctaLabel')}
    </Link>
  )
}

function Arrow({ direction, onClick }) {
  const { t } = useT()
  return (
    <button
      onClick={onClick}
      aria-label={direction === 'left' ? t('hero.prev') : t('hero.next')}
      className={`absolute top-1/2 -translate-y-1/2 ${direction === 'left' ? 'left-4 md:left-8' : 'right-4 md:right-8'} z-20 h-12 w-12 md:h-14 md:w-14 rounded-full bg-white text-ink shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-transform`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
      </svg>
    </button>
  )
}

// Título que sube palabra por palabra (cada palabra en su propia "ventana").
// `glow`: la última palabra ("RITUAL") queda encendida con un destello lila que la recorre.
function AnimatedTitle({ text, glow = false }) {
  const words = text.split(' ')
  return (
    <h1 className="mt-3 font-heavy font-black uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tighter drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] max-w-5xl">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const glowing = glow && i === words.length - 1
          const windowed = (
            <span
              key={`${word}-${i}`}
              className={`inline-block overflow-hidden align-bottom pb-[0.08em] ${glowing ? 'relative' : 'mr-[0.22em] last:mr-0'}`}
            >
              <span className="hero-word inline-block" style={{ animationDelay: `${200 + i * WORD_STAGGER_MS}ms` }}>
                {glowing ? <span className="ritual-glow-word">{word}</span> : word}
              </span>
            </span>
          )
          if (!glowing) return windowed
          // El halo va fuera de la "ventana" (overflow-hidden) para que el brillo no se recorte.
          return (
            <span key={`${word}-${i}`} className="relative inline-block align-bottom">
              <span className="ritual-glow-halo" aria-hidden="true">
                {word}
              </span>
              {windowed}
            </span>
          )
        })}
      </span>
    </h1>
  )
}

// Hero a pantalla completa con banners administrables.
// - `subtitle` se muestra como etiqueta píldora; `showMascot` agrega la escena animada (logo + personaje + niebla).
// - Parallax: el fondo y los personajes se desplazan en sentidos opuestos siguiendo el puntero.
export default function HeroCarousel({ banners }) {
  const { t, tx } = useT()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [durations, setDurations] = useState({})
  const sectionRef = useRef(null)
  const count = banners.length
  // Los videos se quedan lo que duran; las imágenes, AUTOPLAY_MS.
  const slideMs = Math.max(AUTOPLAY_MS, durations[banners[index]?.id] ?? 0)

  useEffect(() => {
    if (count < 2 || paused) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), slideMs)
    return () => clearTimeout(timer)
  }, [count, paused, index, slideMs])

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
        const titleWords = tx(banner, 'title').split(' ').length
        return (
          <div
            key={banner.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ${active ? 'opacity-100 hero-in' : 'opacity-0 pointer-events-none'}`}
          >
            {/* Fondo: con la escena del ritual es el espacio negro (lo pinta RitualSky);
                si no, la imagen o video del banner con parallax suave. */}
            {banner.showMascot ? (
              <div className="absolute inset-0 bg-black" />
            ) : (
              <>
                <div className="absolute -inset-8 transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*-24px),calc(var(--my)*-16px))]">
                  <BannerMedia
                    src={imageUrl(banner.image)}
                    active={active}
                    onDuration={(ms) => setDurations((prev) => ({ ...prev, [banner.id]: ms }))}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/30" />
              </>
            )}

            {banner.showMascot && <HeroCrew active={active} />}

            <div className={`absolute inset-x-0 bottom-0 z-10 px-6 md:px-16 lg:px-24 pb-16 md:pb-20 flex flex-col gap-8 ${
                // Con escena, el botón va bajo el título para dejar libre al personaje (derecha).
                banner.showMascot ? 'md:gap-6' : 'md:flex-row md:items-end md:justify-between'
              }`}>
              <div>
                {banner.subtitle && (
                  <span className="hero-item inline-block -skew-x-6 rounded-lg bg-gradient-to-r from-lime via-lime to-fuchsia-300 px-4 md:px-5 py-1.5 font-heavy font-black italic uppercase text-base md:text-2xl text-ink shadow-lg">
                    {tx(banner, 'subtitle')}
                  </span>
                )}
                <AnimatedTitle text={tx(banner, 'title')} glow={banner.showMascot} />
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
                aria-label={t('hero.goTo', { n: i + 1 })}
                onClick={() => go(i)}
                className={`relative h-2 overflow-hidden rounded-full transition-all ${i === index ? 'w-10 bg-white/30' : 'w-2 bg-white/50 hover:bg-white/80'}`}
              >
                {/* Barra de progreso del autoplay */}
                {i === index && (
                  <span
                    key={`${index}-${paused}`}
                    className={`absolute inset-y-0 left-0 bg-white ${paused ? 'w-full' : 'w-0 animate-[hero-progress_linear_forwards]'}`}
                    style={{ animationDuration: `${slideMs}ms` }}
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
