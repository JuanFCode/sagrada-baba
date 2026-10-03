import { useId } from 'react'
import { LOGO_PATHS } from './logo-paths'

// Logo "SAGRADA BABA" estilo látex inflado (referencia: tipografía líquida 3D):
// letras como trazos vectoriales (no texto, así se ve igual en Safari), material
// brillante con sombreado + reflejos, goteos que se derriten, anillo orbital
// que cruza la palabra y destellos de cuatro puntas. `tagline` muestra el lema debajo.
const W = 900
const SAGRADA = { x: 48, y: 30, sy: 1.25 }
const BABA = { x: 48 + (LOGO_PATHS.sagrada.width - LOGO_PATHS.baba.width) / 2, y: 178, sy: 1.25 }

// Goteos colgando de BABA y gotas sueltas (coordenadas del logo)
const DRIPS = [
  { x: 292, top: 350, length: 74, width: 30 },
  { x: 622, top: 352, length: 52, width: 26 },
]
const DROPLETS = [
  [214, 404, 10, 13],
  [470, 404, 9, 12],
  [828, 230, 10, 13],
  [64, 196, 9, 12],
]

function dripPath({ x, top, length, width }) {
  const half = width / 2
  const bulb = half * 1.05
  const end = top + length
  return `M${x - half},${top} C${x - half},${top + length * 0.5} ${x - half * 0.55},${end - bulb} ${x - bulb},${end} A${bulb},${bulb} 0 1,0 ${x + bulb},${end} C${x + half * 0.55},${end - bulb} ${x + half},${top + length * 0.5} ${x + half},${top} Z`
}

function sparkle(cx, cy, r) {
  const k = r * 0.16
  return `M${cx},${cy - r} C${cx + k},${cy - k} ${cx + k},${cy - k} ${cx + r},${cy} C${cx + k},${cy + k} ${cx + k},${cy + k} ${cx},${cy + r} C${cx - k},${cy + k} ${cx - k},${cy + k} ${cx - r},${cy} C${cx - k},${cy - k} ${cx - k},${cy - k} ${cx},${cy - r} Z`
}

// `compact`: solo letras y goteos (para el header, donde el anillo y los destellos ensucian).
export default function Wordmark({ className = '', tagline = false, animated = true, compact = false }) {
  const uid = useId().replace(/:/g, '')
  const id = (name) => `logo-${name}-${uid}`
  const ring = { cx: 452, cy: 214, rx: 440, ry: 86, rotate: -10 }
  const ringTransform = `rotate(${ring.rotate} ${ring.cx} ${ring.cy})`
  const height = tagline ? 470 : 430
  const viewBox = compact ? `30 60 ${W - 60} 380` : `0 0 ${W} ${height}`

  return (
    <svg
      viewBox={viewBox}
      className={`${animated ? 'logo-animated' : ''} ${className}`}
      role="img"
      aria-label="Sagrada Baba"
    >
      <defs>
        <linearGradient id={id('latex')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d4c4ff" />
          <stop offset="0.55" stopColor="#b49cf2" />
          <stop offset="1" stopColor="#8f72e0" />
        </linearGradient>
        {/* Material: sombreado difuso (volumen) × color + reflejo especular */}
        <filter id={id('gloss')} x="-10%" y="-20%" width="120%" height="140%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="blur" />
          <feDiffuseLighting in="blur" surfaceScale="7" diffuseConstant="1.15" lightingColor="#ffffff" result="diffuse">
            <feDistantLight azimuth="250" elevation="42" />
          </feDiffuseLighting>
          <feComposite
            in="SourceGraphic"
            in2="diffuse"
            operator="arithmetic"
            k1="1.12"
            k2="0"
            k3="0"
            k4="0"
            result="shaded"
          />
          <feSpecularLighting
            in="blur"
            surfaceScale="7"
            specularConstant="1.25"
            specularExponent="38"
            lightingColor="#ffffff"
            result="spec"
          >
            <fePointLight x="300" y="-260" z="340" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="shine" />
          <feComposite in="shaded" in2="shine" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
        </filter>
        <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <clipPath id={id('ring-back')}>
          <rect x="0" y="0" width={W} height={ring.cy} transform={ringTransform} />
        </clipPath>
        <clipPath id={id('ring-front')}>
          <rect x="0" y={ring.cy} width={W} height={height} transform={ringTransform} />
        </clipPath>
      </defs>

      {/* Sombra suave detrás de todo */}
      {!compact && (
        <ellipse cx="452" cy="300" rx="380" ry="70" fill="#5b3fb8" opacity="0.12" filter={`url(#${id('soft')})`} />
      )}

      {/* Mitad trasera del anillo (pasa por detrás de las letras) */}
      {!compact && (
        <g clipPath={`url(#${id('ring-back')})`} filter={`url(#${id('gloss')})`}>
          <ellipse
            cx={ring.cx}
            cy={ring.cy}
            rx={ring.rx}
            ry={ring.ry}
            transform={ringTransform}
            fill="none"
            stroke={`url(#${id('latex')})`}
            strokeWidth="14"
          />
        </g>
      )}

      {/* Letras + goteos + gotas: un solo material para que todo se vea fundido */}
      <g fill={`url(#${id('latex')})`} filter={`url(#${id('gloss')})`}>
        <g transform={`translate(${SAGRADA.x} ${SAGRADA.y}) scale(1 ${SAGRADA.sy})`}>
          {LOGO_PATHS.sagrada.glyphs.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <g transform={`translate(${BABA.x} ${BABA.y}) scale(1 ${BABA.sy})`}>
          {LOGO_PATHS.baba.glyphs.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {DRIPS.map((drip) => (
          <path key={drip.x} className="logo-drip" d={dripPath(drip)} />
        ))}
        {DROPLETS.map(([cx, cy, rx, ry]) => (
          <ellipse key={cx} className="logo-droplet" cx={cx} cy={cy} rx={rx} ry={ry} />
        ))}
      </g>

      {/* Mitad delantera del anillo */}
      {!compact && (
        <g clipPath={`url(#${id('ring-front')})`} filter={`url(#${id('gloss')})`}>
          <ellipse
            cx={ring.cx}
            cy={ring.cy}
            rx={ring.rx}
            ry={ring.ry}
            transform={ringTransform}
            fill="none"
            stroke={`url(#${id('latex')})`}
            strokeWidth="14"
          />
        </g>
      )}

      {/* Destellos */}
      {!compact && (
        <g fill={`url(#${id('latex')})`} filter={`url(#${id('gloss')})`}>
          <path className="logo-sparkle" d={sparkle(800, 46, 34)} />
          <path className="logo-sparkle logo-sparkle-2" d={sparkle(92, 366, 30)} />
          <path className="logo-sparkle logo-sparkle-3" d={sparkle(866, 330, 16)} />
        </g>
      )}

      {tagline && (
        <text
          x="452"
          y="455"
          textAnchor="middle"
          fontFamily="Montserrat, Arial, sans-serif"
          fontWeight="800"
          fontSize="26"
          letterSpacing="14"
          fill="currentColor"
        >
          SIENTE EL RITUAL
        </text>
      )}
    </svg>
  )
}
