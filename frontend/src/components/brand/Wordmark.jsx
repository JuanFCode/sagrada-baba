import { useId } from 'react'
import { LOGO_PATHS } from './logo-paths'

// Logo "sagrada baba" peludo (referencia: letras de felpa 3D tipo "Shabba").
// Letras como trazos vectoriales (fuente Chewy) engordadas con un contorno redondo
// para que sean tubos inflados, y un filtro que les da:
//   volumen (luz difusa + brillo suave) · borde deshilachado (pelos) · grano de fibra.
// `color` cambia el tono del pelo; `tagline` agrega el lema debajo.
const PAD = 30
const STROKE = 11

export default function Wordmark({ className = '', color = '#ff8a1c', tagline = false }) {
  const uid = useId().replace(/:/g, '')
  const fur = `fur-${uid}`
  const width = LOGO_PATHS.width + PAD * 2
  const height = LOGO_PATHS.bottom + PAD + (tagline ? 54 : 18)

  return (
    <svg viewBox={`0 ${LOGO_PATHS.top - PAD} ${width} ${height - LOGO_PATHS.top + PAD}`} className={className} role="img" aria-label="Sagrada Baba">
      <defs>
        <filter id={fur} x="-8%" y="-15%" width="116%" height="140%" colorInterpolationFilters="sRGB">
          {/* Volumen: el alfa difuminado se ilumina como una superficie redondeada */}
          <feGaussianBlur in="SourceAlpha" stdDeviation="14" result="blur" />
          <feDiffuseLighting in="blur" surfaceScale="14" diffuseConstant="1" lightingColor="#fff" result="shade">
            <feDistantLight azimuth="240" elevation="48" />
          </feDiffuseLighting>
          <feSpecularLighting in="blur" surfaceScale="14" specularConstant="0.45" specularExponent="10" lightingColor="#fff" result="sheen">
            <fePointLight x="200" y="-300" z="300" />
          </feSpecularLighting>
          {/* Pelos: el borde se desplaza con ruido fino */}
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="4" result="hair" />
          <feDisplacementMap in="SourceGraphic" in2="hair" scale="7" xChannelSelector="R" yChannelSelector="G" result="fuzzy" />
          {/* Fibras: grano suave sobre el color */}
          <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="9" result="fiberNoise" />
          <feDiffuseLighting in="fiberNoise" surfaceScale="1.4" lightingColor="#fff" result="fibers">
            <feDistantLight azimuth="235" elevation="60" />
          </feDiffuseLighting>
          <feComposite in="fuzzy" in2="shade" operator="arithmetic" k1="1.05" k2="0" k3="0.08" k4="0" result="shaded" />
          <feComposite in="shaded" in2="fibers" operator="arithmetic" k1="1.12" k2="0" k3="0" k4="0" result="textured" />
          <feComposite in="textured" in2="sheen" operator="arithmetic" k1="0" k2="1" k3="0.35" k4="0" result="lit" />
          <feComposite in="lit" in2="fuzzy" operator="in" result="body" />
          <feDropShadow in="body" dx="0" dy="16" stdDeviation="12" floodColor="#05010d" floodOpacity="0.35" />
        </filter>
      </defs>

      <g
        transform={`translate(${PAD} 0)`}
        fill={color}
        stroke={color}
        strokeWidth={STROKE}
        strokeLinejoin="round"
        paintOrder="stroke"
        filter={`url(#${fur})`}
      >
        {LOGO_PATHS.glyphs.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {tagline && (
        <text
          x={width / 2}
          y={LOGO_PATHS.bottom + 52}
          textAnchor="middle"
          fontFamily="Montserrat, Arial, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="14"
          fill="currentColor"
        >
          SIENTE EL RITUAL
        </text>
      )}
    </svg>
  )
}
