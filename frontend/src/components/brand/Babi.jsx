import { useEffect, useId, useRef } from 'react'

const MAX_PUPIL_OFFSET = 7

// Babi, la Baba Sagrada: mascota de la marca. Criatura de baba cósmica con halo
// planetario. Animaciones en CSS (index.css, clases babi-*); los ojos siguen el puntero.
// `trackPointer` en false deja la mirada fija (útil en lugares chicos).
export default function Babi({ className = '', trackPointer = true }) {
  const id = useId().replace(/:/g, '')
  const svgRef = useRef(null)
  const ids = {
    body: `babi-body-${id}`,
    felt: `babi-felt-${id}`,
    glow: `babi-glow-${id}`,
    halo: `babi-halo-path-${id}`,
  }

  // Mueve las pupilas hacia el puntero escribiendo variables CSS (sin re-renderizar).
  useEffect(() => {
    const svg = svgRef.current
    if (!trackPointer || !svg) return
    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = svg.getBoundingClientRect()
        const dx = event.clientX - (rect.left + rect.width / 2)
        const dy = event.clientY - (rect.top + rect.height * 0.45)
        const distance = Math.hypot(dx, dy) || 1
        const pull = Math.min(1, distance / 300)
        svg.style.setProperty('--px', `${(dx / distance) * MAX_PUPIL_OFFSET * pull}px`)
        svg.style.setProperty('--py', `${(dy / distance) * MAX_PUPIL_OFFSET * pull}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [trackPointer])

  const eye = (cx) => (
    <g className="babi-eye">
      <ellipse cx={cx} cy="185" rx="26" ry="31" fill="#fff" />
      <g className="babi-pupil">
        <circle cx={cx} cy="188" r="15" fill="#1b1033" />
        <circle cx={cx - 5} cy="181" r="5.5" fill="#fff" />
        <circle cx={cx + 5} cy="194" r="2.2" fill="#fff" opacity="0.8" />
      </g>
    </g>
  )

  return (
    <svg ref={svgRef} viewBox="0 0 320 390" className={`babi ${className}`} role="img" aria-label="Babi, la mascota de Sagrada Baba">
      <defs>
        <radialGradient id={ids.body} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ece4ff" />
          <stop offset="0.4" stopColor="#b49cff" />
          <stop offset="0.8" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#4c1d95" />
        </radialGradient>
        {/* Textura de peluche, igual que los planetas del hero */}
        <filter id={ids.felt} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#fff" surfaceScale="1.2" result="light">
            <feDistantLight azimuth="225" elevation="60" />
          </feDiffuseLighting>
          <feComposite in="light" in2="SourceGraphic" operator="arithmetic" k1="1.18" k2="0" k3="0" k4="0" result="tex" />
          <feComposite in="tex" in2="SourceAlpha" operator="in" />
        </filter>
        <filter id={ids.glow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <path id={ids.halo} d="M98,62 a62,15 0 1,0 124,0 a62,15 0 1,0 -124,0" />
      </defs>

      {/* Sombra en el suelo: se achica cuando Babi sube */}
      <ellipse className="babi-shadow" cx="160" cy="384" rx="82" ry="9" fill="#000" opacity="0.35" />

      <g className="babi-float">
        {/* Halo / anillo planetario con lunita en órbita */}
        <g className="babi-halo">
          <ellipse cx="160" cy="62" rx="62" ry="15" fill="none" stroke="#ffc94d" strokeWidth="10" opacity="0.6" filter={`url(#${ids.glow})`} />
          <ellipse cx="160" cy="62" rx="62" ry="15" fill="none" stroke="#ffd36e" strokeWidth="8" />
          <ellipse cx="160" cy="59" rx="58" ry="12" fill="none" stroke="#fff3c4" strokeWidth="2" opacity="0.8" />
          <circle r="6" fill="#d6ff3d" className="babi-moon">
            <animateMotion dur="4s" repeatCount="indefinite">
              <mpath href={`#${ids.halo}`} />
            </animateMotion>
          </circle>
        </g>

        {/* Brazo izquierdo (en reposo) */}
        <path d="M72,232 C56,246 46,264 53,272 C60,279 70,269 77,256 Z" fill={`url(#${ids.body})`} filter={`url(#${ids.felt})`} />

        {/* Cuerpo de baba con gotas abajo */}
        <path
          d="M160,92 C226,92 262,142 266,206 C270,262 262,300 248,318 C243,327 236,326 232,318 C231,338 228,362 217,365 C206,368 205,348 203,330 C197,342 182,343 176,328 C171,348 165,358 156,357 C147,356 146,340 142,330 C134,343 117,339 114,324 C111,343 104,352 96,348 C89,344 91,330 88,316 C69,300 52,266 56,206 C60,142 94,92 160,92 Z"
          fill={`url(#${ids.body})`}
          filter={`url(#${ids.felt})`}
        />

        {/* Brillos de gelatina */}
        <ellipse cx="110" cy="142" rx="20" ry="34" fill="#fff" opacity="0.5" transform="rotate(-28 110 142)" />
        <circle cx="136" cy="118" r="7" fill="#fff" opacity="0.75" />
        <ellipse cx="236" cy="262" rx="7" ry="16" fill="#fff" opacity="0.18" transform="rotate(12 236 262)" />
        {/* Brillo en los goteos */}
        <ellipse cx="214" cy="352" rx="3" ry="7" fill="#fff" opacity="0.45" />
        <ellipse cx="153" cy="346" rx="2.5" ry="5" fill="#fff" opacity="0.4" />
        <ellipse cx="97" cy="338" rx="2.5" ry="5" fill="#fff" opacity="0.35" />

        {/* Cara */}
        {eye(124)}
        {eye(196)}
        <ellipse cx="96" cy="226" rx="15" ry="8" fill="#ff7ab6" opacity="0.55" />
        <ellipse cx="224" cy="226" rx="15" ry="8" fill="#ff7ab6" opacity="0.55" />
        <path d="M138,226 Q160,256 182,226 Q160,236 138,226 Z" fill="#2a0f3d" />
        <ellipse cx="160" cy="241" rx="9" ry="4.5" fill="#ff7ab6" />

        {/* Estrella sagrada en el pecho */}
        <g className="babi-star">
          <circle cx="160" cy="288" r="12" fill="#ffc94d" opacity="0.5" filter={`url(#${ids.glow})`} />
          <path d="M160,274 Q160,288 174,288 Q160,288 160,302 Q160,288 146,288 Q160,288 160,274 Z" fill="#ffd36e" />
        </g>

        {/* Brazo derecho saludando */}
        <path
          className="babi-arm"
          d="M246,232 C268,216 289,192 287,176 C285,165 272,166 268,177 C262,194 251,206 238,216 Z"
          fill={`url(#${ids.body})`}
          filter={`url(#${ids.felt})`}
        />

        {/* Gota de baba que cae */}
        <path className="babi-drip" d="M156,352 C162,362 165,368 165,373 A9,9 0 1,1 147,373 C147,368 150,362 156,352 Z" fill="#9f7aea" />
      </g>
    </svg>
  )
}
