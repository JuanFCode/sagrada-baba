import { useId } from 'react'

const TONES = {
  lilac: '#b49cff',
  gold: '#ffc94d',
  ink: '#6b2bd9',
}

// Logotipo "SAGRADA BABA" en letra inflada (Modak) con brillo de globo:
// un filtro de luz especular sobre el texto simula el volumen. Es SVG, así que
// se ve igual en todos los navegadores y escala sin perder calidad.
export default function Wordmark({ tone = 'lilac', accent = 'gold', stacked = true, className = '' }) {
  const id = useId().replace(/:/g, '')
  const filter = `puffy-${id}`
  const fill = TONES[tone]
  const accentFill = TONES[accent]

  const word = (text, x, y, width, color) => (
    <text
      x={x}
      y={y}
      textLength={width}
      lengthAdjust="spacingAndGlyphs"
      fontFamily="Modak, 'Arial Black', sans-serif"
      fontSize="150"
      fill={color}
      filter={`url(#${filter})`}
    >
      {text}
    </text>
  )

  return (
    <svg
      viewBox={stacked ? '0 0 560 300' : '0 0 1100 170'}
      className={className}
      role="img"
      aria-label="Sagrada Baba"
    >
      <defs>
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
          {word('SAGRADA', 8, 118, 544, fill)}
          {word('BABA', 120, 240, 320, accentFill)}
        </g>
      ) : (
        <g transform="scale(1,1.12)">
          {word('SAGRADA', 8, 130, 640, fill)}
          {word('BABA', 670, 130, 420, accentFill)}
        </g>
      )}
    </svg>
  )
}
