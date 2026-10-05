// Niebla que se arremolina por el suelo de la escena (hero y cabeceras de página).
const FOG = [
  { className: 'left-[-20%] bottom-[-10%] w-[70%] h-[24%]', duration: 26, delay: 0 },
  { className: 'right-[-25%] bottom-[-8%] w-[80%] h-[22%]', duration: 32, delay: -12 },
  { className: 'left-[15%] bottom-[-12%] w-[60%] h-[20%]', duration: 22, delay: -6 },
]

export default function SceneFog({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {FOG.map((fog, i) => (
        <span
          key={i}
          className={`ritual-fog absolute ${fog.className}`}
          style={{ animationDuration: `${fog.duration}s`, animationDelay: `${fog.delay}s` }}
        />
      ))}
    </div>
  )
}
