import { useId } from 'react'

// Logotipo "SAGRADA BABA" en letra inflada (Modak) con acabado holográfico:
// degradado iridiscente (turquesa → violeta → rosa → oro) + brillo de globo con
// luz especular. Es SVG: se ve igual en todos los navegadores y escala sin perder calidad.
export default function Wordmark({ stacked = true, className = '' }) {
  const id = useId().replace(/:/g, '')
  const filter = `puffy-${id}`
  const holo = `holo-${id}`
  const holoAlt = `holo-alt-${id}`

  const word = (text, x, y, width, fill) => (
    <text
      x={x}
      y={y}
      textLength={width}
      lengthAdjust="spacingAndGlyphs"
      fontFamily="Modak, 'Arial Black', sans-serif"
      fontSize="150"
      fill={`url(#${fill})`}
      filter={`url(#${filter})`}
    >
      {text}
    </text>
  )

  return (
    <svg viewBox={stacked ? '0 0 560 300' : '0 0 1100 170'} className={className} role="img" aria-label="Sagrada Baba">
      <defs>
        <linearGradient id={holo} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="0.35" stopColor="#a78bfa" />
          <stop offset="0.7" stopColor="#f0abfc" />
          <stop offset="1" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id={holoAlt} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0abfc" />
          <stop offset="0.5" stopColor="#fde68a" />
          <stop offset="1" stopColor="#5eead4" />
        </linearGradient>
        <filter id={filter} x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="blur" />
          <feSpecularLighting in="blur" surfaceScale="7" specularConstant="1.1" specularExponent="28" lightingColor="#ffffff" result="spec">
            <fePointLight x="-300" y="-400" z="420" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="shine" />
          <feComposite in="SourceGraphic" in2="shine" operator="arithmetic" k1="0" k2="1" k3="0.85" k4="0" />
        </filter>
      </defs>
      {stacked ? (
        <g transform="scale(1,1.18)">
          {word('SAGRADA', 8, 118, 544, holo)}
          {word('BABA', 120, 240, 320, holoAlt)}
        </g>
      ) : (
        <g transform="scale(1,1.12)">
          {word('SAGRADA', 8, 130, 640, holo)}
          {word('BABA', 670, 130, 420, holoAlt)}
        </g>
      )}
    </svg>
  )
}
