import { SIGNS } from './zodiac'

// Sello sagrado detrás del logo: aura morada que respira, un anillo zodiacal que gira
// muy lento (los 12 signos del horóscopo del ritual) y, al entrar el hero, una onda de
// "invocación" que se expande cuando el logo aterriza.
const CENTER = 200
const TICKS = Array.from({ length: 72 }, (_, i) => i * 5)

export default function SacredHalo() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 w-[84%] aspect-square -translate-x-1/2 -translate-y-1/2 text-lime"
      aria-hidden="true"
    >
      <span className="halo-aura absolute inset-[6%] rounded-full" />
      <span className="halo-burst absolute inset-[10%] rounded-full" />
      <svg viewBox="0 0 400 400" className="halo-ring absolute inset-0 h-full w-full overflow-visible">
        <g className="halo-spin">
          <circle cx={CENTER} cy={CENTER} r="197" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.8" />
          <circle cx={CENTER} cy={CENTER} r="168" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="0.8" />
          {TICKS.map((deg) => (
            <line
              key={deg}
              x1={CENTER}
              y1={CENTER - 168}
              x2={CENTER}
              y2={CENTER - (deg % 30 === 0 ? 178 : 172)}
              stroke="currentColor"
              strokeOpacity={deg % 30 === 0 ? 0.55 : 0.3}
              strokeWidth="0.8"
              transform={`rotate(${deg} ${CENTER} ${CENTER})`}
            />
          ))}
          {SIGNS.map((sign, i) => (
            <text
              key={sign.key}
              x={CENTER}
              y={CENTER - 185}
              fill="currentColor"
              fillOpacity="0.7"
              fontSize="12"
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${i * 30 + 15} ${CENTER} ${CENTER})`}
            >
              {sign.glyph}
            </text>
          ))}
        </g>
        <g className="halo-spin-reverse">
          <circle
            cx={CENTER}
            cy={CENTER}
            r="150"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeDasharray="0.5 9"
            strokeLinecap="round"
          />
          {[0, 90, 180, 270].map((deg) => (
            <path
              key={deg}
              d={`M${CENTER} ${CENTER - 158} l4 8 -4 8 -4 -8z`}
              fill="currentColor"
              fillOpacity="0.6"
              transform={`rotate(${deg + 45} ${CENTER} ${CENTER})`}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
