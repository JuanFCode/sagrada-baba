import Reveal from '../../components/ui/Reveal'

// Gotas del subrayado (posición en % del ancho de la línea y ritmo propio).
const LINE_DROPS = [
  { left: 22, delay: 1.2, duration: 6.5 },
  { left: 61, delay: 3.6, duration: 8 },
  { left: 84, delay: 5.4, duration: 7.2 },
]

// Título centrado de las secciones del inicio: aparece desenfocado al hacer scroll y
// debajo se dibuja una línea de "baba sagrada" (la del logo) que gotea.
export default function HomeHeading({ eyebrow, title, dark = false }) {
  return (
    <Reveal variant="blur" className="text-center mb-12 md:mb-14">
      {eyebrow && (
        <p className={`font-heavy font-extrabold uppercase tracking-[0.2em] text-sm ${dark ? 'text-lime' : 'text-cosmos'}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-2 font-heavy font-black italic uppercase text-4xl md:text-6xl tracking-tighter leading-none ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      <span className="baba-line" aria-hidden="true">
        {LINE_DROPS.map((drop) => (
          <span
            key={drop.left}
            className="slime-drop is-sm"
            style={{ left: `${drop.left}%`, '--drip-delay': `${drop.delay}s`, '--drip-duration': `${drop.duration}s` }}
          />
        ))}
      </span>
    </Reveal>
  )
}
