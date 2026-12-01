// Texto cuyas palabras suben una a una desde una "ventana" (como el título del hero).
// Va dentro del título (h1/h2) y necesita un ancestro `.hero-in` para animar.
// `glow`: la última palabra lleva el destello lila y el halo morado de "RITUAL".
const STAGGER_MS = 90

export default function RiseWords({ text = '', glow = false, startDelay = 200 }) {
  const words = text.split(' ').filter(Boolean)
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const glowing = glow && i === words.length - 1
          const windowed = (
            <span
              key={`${word}-${i}`}
              className={`inline-block overflow-hidden align-bottom pb-[0.08em] ${glowing ? 'relative' : 'mr-[0.22em] last:mr-0'}`}
            >
              <span className="hero-word inline-block" style={{ animationDelay: `${startDelay + i * STAGGER_MS}ms` }}>
                {glowing ? <span className="ritual-glow-word">{word}</span> : word}
              </span>
            </span>
          )
          if (!glowing) return windowed
          // El halo va fuera de la ventana (overflow-hidden) para que el brillo no se recorte.
          return (
            <span key={`${word}-${i}`} className="relative inline-block align-bottom">
              <span className="ritual-glow-halo">{word}</span>
              {windowed}
            </span>
          )
        })}
      </span>
    </>
  )
}
