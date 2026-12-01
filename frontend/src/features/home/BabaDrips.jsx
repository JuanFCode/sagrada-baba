// La "baba sagrada": gotas moradas y brillantes que se estiran desde la base de las
// letras del logo, se desprenden y caen desvaneciéndose. Va DETRÁS del logo para que
// cada gota salga de debajo de la felpa. Posiciones en % del cuadro del logo (1200×563).
const DRIPS = [
  { left: 13, top: 66, duration: 8.5, delay: 2.2 },
  { left: 35.5, top: 90, duration: 7, delay: 1.6 },
  { left: 51.5, top: 87.5, duration: 9.5, delay: 4.4 },
  { left: 65.5, top: 90, duration: 8, delay: 6.1 },
  { left: 80, top: 86, duration: 10.5, delay: 3.3 },
]

export default function BabaDrips() {
  return (
    <div className="baba-drips pointer-events-none absolute inset-0" aria-hidden="true">
      {DRIPS.map((drip, i) => (
        <span
          key={i}
          className="baba-drip"
          style={{
            left: `${drip.left}%`,
            top: `${drip.top}%`,
            '--drip-duration': `${drip.duration}s`,
            '--drip-delay': `${drip.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
