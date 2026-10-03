import Reveal from '../../components/ui/Reveal'

// Título centrado de las secciones del inicio (aparece al hacer scroll).
export default function HomeHeading({ eyebrow, title, dark = false }) {
  return (
    <Reveal className="text-center mb-12">
      {eyebrow && (
        <p className={`font-heavy font-extrabold uppercase tracking-[0.2em] text-sm ${dark ? 'text-lime' : 'text-cosmos'}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-2 font-heavy font-black italic uppercase text-4xl md:text-6xl tracking-tighter leading-none ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
    </Reveal>
  )
}
