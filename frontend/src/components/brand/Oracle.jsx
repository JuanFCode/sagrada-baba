import { useEffect, useId, useRef } from 'react'

const MAX_GLINT_OFFSET = 6

// Baba, el oráculo cósmico: personaje de la marca ("baba" = sabio/santo).
// Busto de un ser alienígena con piel iridiscente, ojos con galaxias, tercer ojo,
// ornamentos de oro, mandala de geometría sagrada y humo. Animaciones en index.css
// (clases oracle-*). Los reflejos de los ojos siguen el puntero si trackPointer está activo.
export default function Oracle({ className = '', trackPointer = true }) {
  const uid = useId().replace(/:/g, '')
  const svgRef = useRef(null)
  const id = (name) => `oracle-${name}-${uid}`
  const url = (name) => `url(#${id(name)})`

  useEffect(() => {
    const svg = svgRef.current
    if (!trackPointer || !svg) return
    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = svg.getBoundingClientRect()
        const dx = event.clientX - (rect.left + rect.width / 2)
        const dy = event.clientY - (rect.top + rect.height * 0.42)
        const distance = Math.hypot(dx, dy) || 1
        const pull = Math.min(1, distance / 320)
        svg.style.setProperty('--gx', `${(dx / distance) * MAX_GLINT_OFFSET * pull}px`)
        svg.style.setProperty('--gy', `${(dy / distance) * MAX_GLINT_OFFSET * pull}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [trackPointer])

  // Ojo almendrado inclinado con una galaxia dentro. `mirror` refleja el ojo izquierdo.
  const eye = (mirror) => {
    const t = mirror ? 'translate(400,0) scale(-1,1)' : undefined
    return (
      <g transform={t}>
        <g className="oracle-eye">
          <path d="M108,192 C138,170 180,184 192,214 C168,234 124,224 108,192 Z" fill={url('galaxy')} />
          <circle cx="146" cy="206" r="2" fill="#fff" opacity="0.9" />
          <circle cx="164" cy="214" r="1.2" fill="#c4f1ff" />
          <circle cx="132" cy="200" r="1" fill="#ffd6f5" />
          <g className="oracle-glint">
            <ellipse cx="140" cy="198" rx="7" ry="4.5" fill="#fff" opacity="0.85" transform="rotate(-20 140 198)" />
            <circle cx="170" cy="214" r="2.4" fill="#fff" opacity="0.6" />
          </g>
          {/* Párpado pesado: mirada serena */}
          <path d="M106,191 C138,166 182,182 194,215 C176,196 140,186 106,191 Z" fill={url('lid')} />
        </g>
        <path d="M106,191 C138,166 182,182 194,215" fill="none" stroke="#ffd36e" strokeWidth="2.2" strokeLinecap="round" />
        {/* Puntos de oro sobre la ceja y marcas en la mejilla */}
        {[[112, 168], [128, 160], [146, 156], [164, 158], [180, 165]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 3.4 : 2.2} fill="#ffd36e" />
        ))}
        <path d="M128,246 l-10,22 M142,250 l-6,20 M156,252 l-2,18" stroke="#ffd36e" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      </g>
    )
  }

  // Arete de luna creciente que se mece.
  const earring = (x) => (
    <g className="oracle-earring" style={{ transformOrigin: `${x}px 218px` }}>
      <line x1={x} y1="218" x2={x} y2="250" stroke="#ffd36e" strokeWidth="2" />
      <circle cx={x} cy="252" r="3" fill="#ffd36e" />
      <path d={`M${x - 11},262 A12,12 0 1,0 ${x + 11},262 A9,9 0 1,1 ${x - 11},262 Z`} fill="#ffd36e" />
      <circle cx={x} cy="281" r="3.5" fill="#22d3ee" />
    </g>
  )

  return (
    <svg ref={svgRef} viewBox="0 0 400 480" className={`oracle ${className}`} role="img" aria-label="Baba, el oráculo cósmico de Sagrada Baba">
      <defs>
        <linearGradient id={id('skin')} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#2dd4bf" />
          <stop offset="0.45" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#c026d3" />
        </linearGradient>
        <radialGradient id={id('volume')} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.85" stopColor="#0b0420" stopOpacity="0.45" />
          <stop offset="1" stopColor="#0b0420" stopOpacity="0.8" />
        </radialGradient>
        {/* Brillo holográfico que barre la piel */}
        <linearGradient id={id('sheen')} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#a5f3fc" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fbcfe8" stopOpacity="0.4" />
          <stop offset="0.55" stopColor="#fef08a" stopOpacity="0.3" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0" />
          <animateTransform attributeName="gradientTransform" type="translate" values="-1 0; 1 0; -1 0" dur="9s" repeatCount="indefinite" />
        </linearGradient>
        <linearGradient id={id('lid')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b21b6" />
          <stop offset="1" stopColor="#3b0f6e" />
        </linearGradient>
        <radialGradient id={id('galaxy')} cx="45%" cy="55%" r="65%">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="0.25" stopColor="#6d28d9" />
          <stop offset="0.6" stopColor="#1e0b3d" />
          <stop offset="1" stopColor="#05010d" />
        </radialGradient>
        <radialGradient id={id('aura')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c026d3" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#7c3aed" stopOpacity="0.25" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('robe')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e1145" />
          <stop offset="1" stopColor="#07031a" />
        </linearGradient>
        <linearGradient id={id('smoke')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e9d5ff" stopOpacity="0" />
          <stop offset="0.4" stopColor="#f5e9ff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#a5f3fc" stopOpacity="0" />
        </linearGradient>
        <filter id={id('blur')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={id('glow')} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <clipPath id={id('head')}>
          <path d="M200,68 C276,68 318,112 316,168 C314,222 282,262 252,296 C234,316 218,334 200,336 C182,334 166,316 148,296 C118,262 86,222 84,168 C82,112 124,68 200,68 Z" />
        </clipPath>
      </defs>

      {/* Aura y mandala de geometría sagrada */}
      <circle className="oracle-aura" cx="200" cy="180" r="190" fill={url('aura')} />
      <g className="oracle-mandala" stroke="#ffd36e" fill="none" opacity="0.55">
        <circle cx="200" cy="180" r="168" strokeWidth="1.2" />
        <circle cx="200" cy="180" r="150" strokeWidth="0.8" strokeDasharray="2 6" />
        {/* Estrella de 12 puntas */}
        <polygon
          strokeWidth="1"
          points={Array.from({ length: 24 }, (_, i) => {
            const r = i % 2 ? 128 : 166
            const a = (Math.PI * i) / 12 - Math.PI / 2
            return `${(200 + r * Math.cos(a)).toFixed(1)},${(180 + r * Math.sin(a)).toFixed(1)}`
          }).join(' ')}
        />
        {/* Flor de la vida */}
        {Array.from({ length: 6 }, (_, i) => {
          const a = (Math.PI / 3) * i
          return <circle key={i} cx={200 + 64 * Math.cos(a)} cy={180 + 64 * Math.sin(a)} r="64" strokeWidth="0.8" />
        })}
      </g>
      <g className="oracle-mandala-reverse" fill="#ffd36e">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (Math.PI / 6) * i
          return <circle key={i} cx={200 + 182 * Math.cos(a)} cy={180 + 182 * Math.sin(a)} r={i % 3 === 0 ? 4 : 2} />
        })}
      </g>

      {/* Humo que sube alrededor */}
      <g fill="none" strokeLinecap="round" filter={url('blur')}>
        <path className="oracle-smoke" d="M110,470 C80,410 140,370 108,312 C82,262 126,232 96,178 C76,140 104,110 92,70" stroke={url('smoke')} strokeWidth="18" />
        <path className="oracle-smoke oracle-smoke-2" d="M292,470 C326,404 262,366 296,306 C322,258 276,226 306,176 C326,138 298,104 312,66" stroke={url('smoke')} strokeWidth="16" />
        <path className="oracle-smoke oracle-smoke-3" d="M200,476 C170,446 236,430 206,404" stroke={url('smoke')} strokeWidth="10" />
      </g>

      <g className="oracle-float">
        {/* Luna creciente flotando sobre la cabeza */}
        <g className="oracle-crown">
          <circle cx="200" cy="36" r="20" fill="#ffd36e" opacity="0.5" filter={url('glow')} />
          <path d="M184,28 A20,20 0 1,0 222,40 A15,15 0 1,1 184,28 Z" fill="#ffd36e" />
          <circle cx="200" cy="58" r="3" fill="#22d3ee" />
        </g>

        {/* Túnica y collar */}
        <path d="M54,480 C66,420 120,388 172,378 L228,378 C280,388 334,420 346,480 Z" fill={url('robe')} />
        <path d="M172,300 C172,340 168,366 160,382 L240,382 C232,366 228,340 228,300 Z" fill={url('skin')} />
        <path d="M172,300 C172,340 168,366 160,382 L240,382 C232,366 228,340 228,300 Z" fill={url('volume')} />
        <path d="M118,404 C150,446 250,446 282,404" fill="none" stroke="#ffd36e" strokeWidth="7" strokeLinecap="round" />
        <path d="M138,420 C164,454 236,454 262,420" fill="none" stroke="#ffd36e" strokeWidth="2" opacity="0.7" />
        {[0.12, 0.3, 0.5, 0.7, 0.88].map((t) => {
          // Cuentas sobre la curva del collar (bezier cuadrática aproximada)
          const x = (1 - t) ** 2 * 118 + 2 * (1 - t) * t * 200 + t * t * 282
          const y = (1 - t) ** 2 * 404 + 2 * (1 - t) * t * 460 + t * t * 404
          return <circle key={t} cx={x} cy={y + 8} r={t === 0.5 ? 9 : 5} fill={t === 0.5 ? '#22d3ee' : '#ffd36e'} />
        })}

        {earring(90)}
        {earring(310)}

        {/* Cabeza */}
        <path d="M200,68 C276,68 318,112 316,168 C314,222 282,262 252,296 C234,316 218,334 200,336 C182,334 166,316 148,296 C118,262 86,222 84,168 C82,112 124,68 200,68 Z" fill={url('skin')} />
        <g clipPath={url('head')}>
          <rect x="60" y="60" width="280" height="290" fill={url('volume')} />
          <rect x="60" y="60" width="280" height="290" fill={url('sheen')} />
        </g>

        {eye(false)}
        {eye(true)}

        {/* Tercer ojo */}
        <g>
          <circle cx="200" cy="126" r="22" fill="#22d3ee" className="oracle-third-glow" filter={url('glow')} />
          <path d="M200,100 C216,112 216,140 200,152 C184,140 184,112 200,100 Z" fill="#12052b" stroke="#ffd36e" strokeWidth="3" />
          <g className="oracle-third-eye">
            <ellipse cx="200" cy="126" rx="7" ry="18" fill="#22d3ee" />
            <ellipse cx="200" cy="126" rx="2.4" ry="12" fill="#05010d" />
          </g>
          {[-1, 1].map((s) => (
            <path key={s} d={`M${200 + s * 24},120 l${s * 12},-6 M${200 + s * 24},132 l${s * 12},6`} stroke="#ffd36e" strokeWidth="2" strokeLinecap="round" />
          ))}
        </g>

        {/* Nariz, labios y marca del mentón */}
        <path d="M194,262 Q200,268 206,262" fill="none" stroke="#3b0f6e" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        <path d="M182,292 Q200,302 218,292 Q200,284 182,292 Z" fill="#4a0d4f" />
        <path d="M188,291 Q200,295 212,291" fill="none" stroke="#f0abfc" strokeWidth="1.2" opacity="0.6" />
        <path d="M200,308 L200,322" stroke="#ffd36e" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="200" cy="328" r="2.4" fill="#ffd36e" />
      </g>

      {/* Partículas */}
      {[[56, 120, 3], [348, 96, 2.5], [40, 300, 2], [360, 270, 3], [300, 30, 2]].map(([x, y, r], i) => (
        <path
          key={i}
          className="oracle-spark"
          style={{ animationDelay: `${i * 0.7}s` }}
          d={`M${x},${y - r * 3} Q${x},${y} ${x + r * 3},${y} Q${x},${y} ${x},${y + r * 3} Q${x},${y} ${x - r * 3},${y} Q${x},${y} ${x},${y - r * 3} Z`}
          fill="#fef3c7"
        />
      ))}
    </svg>
  )
}
