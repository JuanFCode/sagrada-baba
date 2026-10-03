import { imageUrl } from '../../lib/format'
import Astronaut from '../../components/brand/Astronaut'
import Ufo from '../../components/brand/Ufo'
import { useSettings } from '../store/store.store'

// Personajes del hero: platillo volador abduciendo un vape + astronauta a la deriva.
// Si en Ajustes hay una imagen de personaje (PNG/WebP transparente, ej. un render 3D),
// reemplaza al astronauta vectorial y recibe la misma animación.
// Cada capa tiene su propia intensidad de parallax (variables --mx/--my del hero).
export default function HeroCrew() {
  const { heroCharacterImage } = useSettings()

  return (
    <>
      <div className="absolute right-[4%] top-[17%] h-[30vh] md:left-[50%] md:right-auto md:top-[13%] md:h-[46vh] aspect-[340/420] transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*36px),calc(var(--my)*24px))]">
        <div className="hero-pop h-full" style={{ animationDelay: '450ms' }}>
          <Ufo className="h-full w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]" />
        </div>
      </div>

      <div className="absolute left-[2%] top-[34%] h-[26vh] md:left-[24%] md:top-[22%] md:h-[38vh] aspect-[320/380] transition-transform duration-300 ease-out [transform:translate(calc(var(--mx)*18px),calc(var(--my)*12px))]">
        <div className="hero-pop h-full" style={{ animationDelay: '700ms' }}>
          {heroCharacterImage ? (
            <img src={imageUrl(heroCharacterImage)} alt="" className="astro-drift-img h-full w-full object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]" />
          ) : (
            <Astronaut className="h-full w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]" />
          )}
        </div>
      </div>
    </>
  )
}
