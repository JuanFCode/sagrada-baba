import { imageUrl } from '../../lib/format'
import Wordmark from '../../components/brand/Wordmark'
import SceneFog from '../../components/brand/SceneFog'
import { useSettings } from '../store/store.store'
import RitualSky from './RitualSky'
import SacredHalo from './SacredHalo'
import BabaDrips from './BabaDrips'

// Escena animada del hero (banners con `showMascot`), inspirada en el video de la marca:
// el cielo del ritual (constelación del signo de hoy, estrellas fugaces, polvo estelar),
// el logo flota sobre su sello zodiacal soltando gotas de "baba sagrada", el personaje
// (Ajustes → Personaje del inicio) se balancea fumando de la pipa —el humo suelta chispas
// que suben al cosmos— y la niebla se arremolina por el suelo.
// Cada capa tiene su propia intensidad de parallax (variables --mx/--my del hero).
const PIPE_PUFFS = [0, 1, 2, 3, 4, 5]
const PIPE_SPARKS = [
  { x: 20, delay: 0.4, duration: 3.2 },
  { x: 55, delay: 1.5, duration: 3.8 },
  { x: 35, delay: 2.4, duration: 3 },
  { x: 70, delay: 3.1, duration: 4.2 },
]

export default function HeroCrew({ active = true }) {
  const { heroCharacterImage } = useSettings()

  return (
    <>
      <RitualSky active={active} />

      {/* Logo flotante sobre el sello zodiacal */}
      <div className="absolute inset-x-0 top-[13%] md:top-[11%] flex justify-center transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*-14px),calc(var(--my)*-10px))]">
        <div className="relative w-[86vw] max-w-[620px] md:w-[46vw] md:max-w-[min(780px,90vh)]">
          <SacredHalo />
          <div className="hero-drop relative">
            <div className="ritual-float relative">
              <BabaDrips />
              <Wordmark className="relative w-full h-auto [filter:drop-shadow(0_24px_30px_rgba(60,20,90,0.35))_drop-shadow(0_0_28px_rgba(139,63,251,0.45))]" />
            </div>
          </div>
        </div>
      </div>

      {/* Personaje con humo de la pipa */}
      {heroCharacterImage && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[36%] h-[32%] md:left-auto md:translate-x-0 md:right-[8%] md:bottom-[4%] md:h-[60%] aspect-[900/1371] transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*26px),calc(var(--my)*14px))]">
          <div className="hero-rise-in h-full">
            <div className="ritual-sway relative h-full">
              <span className="absolute left-[9.6%] top-[42%] w-[45%] aspect-square -translate-x-1/2 -translate-y-full" aria-hidden="true">
                {PIPE_PUFFS.map((i) => (
                  <span key={i} className="pipe-puff" style={{ animationDelay: `${i * 0.6}s` }} />
                ))}
                {PIPE_SPARKS.map((spark, i) => (
                  <span
                    key={`spark-${i}`}
                    className="pipe-spark"
                    style={{ left: `${spark.x}%`, animationDelay: `${spark.delay}s`, animationDuration: `${spark.duration}s` }}
                  />
                ))}
              </span>
              <img
                src={imageUrl(heroCharacterImage)}
                alt=""
                className="relative h-full w-full object-contain drop-shadow-[0_24px_24px_rgba(20,30,40,0.35)]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Bruma lila que se arremolina por el suelo (nebulosa sobre el espacio negro) */}
      <SceneFog cosmic />
    </>
  )
}
