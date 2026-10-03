import Wordmark from '../../components/brand/Wordmark'
import Reveal from '../../components/ui/Reveal'
import { imageUrl } from '../../lib/format'
import { useSettings } from '../store/store.store'

// "La tripulación": logo peludo gigante al fondo y los personajes de la marca parados
// adelante (composición tipo póster). Los personajes se suben en Admin → Ajustes.
export default function CrewSection() {
  const { crewImages = [] } = useSettings()
  if (crewImages.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-[#dfe4ea] px-5 md:px-10 pt-16 md:pt-24">
      <div className="relative max-w-6xl mx-auto">
        <Reveal>
          <Wordmark className="w-full h-auto" />
        </Reveal>
        <div className="relative -mt-[16%] flex items-end justify-center gap-2 md:gap-8">
          {crewImages.map((src, i) => (
            <Reveal key={src} delay={i * 140} className="flex-1 max-w-[340px]">
              <img
                src={imageUrl(src)}
                alt=""
                loading="lazy"
                className={`w-full h-auto drop-shadow-[0_24px_30px_rgba(15,10,40,0.35)] ${i === 1 ? 'md:-mb-4' : ''}`}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
