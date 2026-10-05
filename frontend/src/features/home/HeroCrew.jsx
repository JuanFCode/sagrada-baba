import { imageUrl } from '../../lib/format'
import Wordmark from '../../components/brand/Wordmark'
import SceneFog from '../../components/brand/SceneFog'
import { useSettings } from '../store/store.store'

// Escena animada del hero (banners con `showMascot`), inspirada en el video de la marca:
// el logo flota arriba, el personaje (Ajustes → Personaje del inicio) se balancea
// fumando de la pipa y la niebla se arremolina por el suelo.
// Cada capa tiene su propia intensidad de parallax (variables --mx/--my del hero).
const PIPE_PUFFS = [0, 1, 2, 3, 4, 5]

export default function HeroCrew() {
  const { heroCharacterImage } = useSettings()

  return (
    <>
      {/* Logo flotante */}
      <div className="absolute inset-x-0 top-[13%] md:top-[11%] flex justify-center transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*-14px),calc(var(--my)*-10px))]">
        <div className="hero-drop w-[86vw] max-w-[620px] md:w-[46vw] md:max-w-[min(780px,90vh)]">
          <div className="ritual-float">
            <Wordmark className="w-full h-auto drop-shadow-[0_24px_30px_rgba(60,20,90,0.35)]" />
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

      {/* Niebla que se arremolina por el suelo */}
      <SceneFog />
    </>
  )
}
