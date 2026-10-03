import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LazyCanvas from './LazyCanvas'
import AmbientScene from './AmbientScene'

gsap.registerPlugin(ScrollTrigger)

export default function VideoHero() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        opacity: 0,
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-void">
      {/*
        Sin video de marca todavía: se muestra el logo como fondo estático.
        Cuando exista frontend/public/videos/hero.mp4, reemplaza el <img> de abajo por:
        <video className="absolute inset-0 h-full w-full object-cover opacity-70" autoPlay muted loop playsInline poster="/images/logo-premium.jpeg">
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      */}
      <img
        src="/images/logo-premium.jpeg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/40 to-void" />

      <LazyCanvas
        className="absolute inset-0 pointer-events-none"
        canvasProps={{ camera: { position: [0, 0, 5], fov: 45 } }}
      >
        <AmbientScene />
      </LazyCanvas>

      <div
        ref={contentRef}
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6"
      >
        <p className="font-impact text-resina text-xs md:text-sm tracking-[0.3em] mb-6">
          RITUAL · ATMÓSFERA · POTENCIA
        </p>
        <h1 className="font-display text-5xl md:text-8xl text-paper leading-none">
          SAGRADA <span className="text-brasa">BABA</span>
        </h1>
        <p className="mt-6 max-w-xl text-bruma text-base md:text-lg">
          Un ritual de humo y ámbar. Explora el catálogo como si estuvieras frente al altar.
        </p>
        <a
          href="#catalogo"
          className="mt-10 font-impact tracking-widest text-sm text-paper border border-paper/30 px-8 py-3 hover:border-brasa hover:text-brasa transition-colors"
        >
          VER CATÁLOGO
        </a>
      </div>
    </section>
  )
}
