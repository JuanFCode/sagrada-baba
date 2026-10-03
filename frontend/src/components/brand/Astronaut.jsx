import { useId } from 'react'

// Astronauta de felpa con cara de sueño (vibra relajada), flotando con su vape.
// Misma textura de fieltro que los planetas del hero. Animaciones: clases astro-* en index.css.
export default function Astronaut({ className = '' }) {
  const uid = useId().replace(/:/g, '')
  const id = (name) => `astro-${name}-${uid}`
  const url = (name) => `url(#${id(name)})`

  return (
    <svg viewBox="0 0 320 380" className={`astro ${className}`} role="img" aria-label="Astronauta de Sagrada Baba">
      <defs>
        <filter id={id('felt')} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="3" seed="11" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#fff" surfaceScale="1.8" result="light">
            <feDistantLight azimuth="225" elevation="55" />
          </feDiffuseLighting>
          <feComposite in="light" in2="SourceGraphic" operator="arithmetic" k1="1.22" k2="0" k3="0" k4="0" result="tex" />
          <feComposite in="tex" in2="SourceAlpha" operator="in" />
        </filter>
        <radialGradient id={id('vol')} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#1b1033" stopOpacity="0.45" />
        </radialGradient>
        <radialGradient id={id('glass')} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#e0f2fe" stopOpacity="0.35" />
          <stop offset="0.7" stopColor="#a5b4fc" stopOpacity="0.12" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0.3" />
        </radialGradient>
        <linearGradient id={id('smoke')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={id('blur')}>
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <clipPath id={id('helmet')}>
          <circle cx="150" cy="118" r="78" />
        </clipPath>
      </defs>

      <g className="astro-drift">
        {/* Mochila */}
        <g filter={url('felt')}>
          <rect x="90" y="170" width="120" height="110" rx="30" fill="#c9c2dc" />
        </g>

        {/* Piernas (flotando, una doblada) */}
        <g filter={url('felt')}>
          <path d="M118,262 C108,292 104,318 114,340 C122,356 146,352 146,334 C146,312 146,290 150,268 Z" fill="#ece8f5" />
          <path d="M176,262 C196,282 222,296 238,318 C248,334 232,350 216,342 C196,330 176,306 160,284 Z" fill="#ece8f5" />
          <ellipse cx="128" cy="346" rx="24" ry="14" fill="#7c5cd6" />
          <ellipse cx="228" cy="340" rx="22" ry="14" fill="#7c5cd6" transform="rotate(30 228 340)" />
        </g>

        {/* Torso del traje */}
        <g filter={url('felt')}>
          <path d="M98,214 C96,178 122,160 150,160 C178,160 204,178 204,214 C204,250 190,280 150,282 C110,280 98,250 98,214 Z" fill="#f2eefa" />
          <path d="M98,214 C96,178 122,160 150,160 C178,160 204,178 204,214 C204,250 190,280 150,282 C110,280 98,250 98,214 Z" fill={url('vol')} />
          {/* Panel del pecho y parche */}
          <rect x="128" y="212" width="44" height="30" rx="8" fill="#b49cf2" />
          <circle cx="140" cy="227" r="5" fill="#d6ff3d" className="astro-led" />
          <circle cx="160" cy="227" r="5" fill="#ff7a1a" />
          <circle cx="182" cy="190" r="11" fill="#ffb81c" />
        </g>

        {/* Brazo izquierdo saludando relajado */}
        <g filter={url('felt')}>
          <path d="M104,196 C80,186 62,166 58,146 C55,132 70,126 78,138 C88,156 100,170 116,178 Z" fill="#ece8f5" />
          <circle cx="66" cy="136" r="15" fill="#7c5cd6" />
        </g>

        {/* Brazo derecho con el vape */}
        <g filter={url('felt')}>
          <path d="M198,200 C222,206 240,214 250,230 C258,242 246,254 236,246 C224,236 210,230 192,226 Z" fill="#ece8f5" />
          <circle cx="246" cy="242" r="15" fill="#7c5cd6" />
          <rect x="240" y="196" width="16" height="44" rx="6" fill="#2a1d4a" transform="rotate(14 248 218)" />
          <rect x="243" y="190" width="10" height="10" rx="3" fill="#d6ff3d" transform="rotate(14 248 218)" />
        </g>

        {/* Bocanada que sale del vape */}
        <g fill={url('smoke')} filter={url('blur')}>
          <circle className="astro-puff" cx="254" cy="176" r="12" />
          <circle className="astro-puff astro-puff-2" cx="262" cy="160" r="16" />
          <circle className="astro-puff astro-puff-3" cx="250" cy="140" r="20" />
        </g>

        {/* Cabeza de felpa (dentro del casco) */}
        <g clipPath={url('helmet')}>
          <rect x="60" y="30" width="180" height="180" fill="#1d1338" />
          <g filter={url('felt')}>
            {/* Orejas con puntada en X */}
            <circle cx="88" cy="128" r="16" fill="#d8b48c" />
            <circle cx="212" cy="128" r="16" fill="#d8b48c" />
            <path d="M82,122 l12,12 M94,122 l-12,12 M206,122 l12,12 M218,122 l-12,12" stroke="#2a1d1a" strokeWidth="2.4" />
            {/* Cara */}
            <ellipse cx="150" cy="130" rx="60" ry="58" fill="#e2c09a" />
            <ellipse cx="150" cy="130" rx="60" ry="58" fill={url('vol')} />
            {/* Pelo negro esponjoso con mechón */}
            <path d="M88,104 C84,70 112,52 140,58 C152,44 184,48 196,66 C214,70 218,94 210,108 C196,92 176,90 160,94 C140,84 110,90 88,104 Z" fill="#141018" />
            <path d="M110,74 C124,66 136,72 132,84 C128,94 118,90 124,80" fill="none" stroke="#e5e1ee" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Ojos de sueño mirando de reojo */}
          <g className="astro-eyes">
            <path d="M112,128 C118,118 138,118 144,128 C138,138 118,138 112,128 Z" fill="#c7d8f2" />
            <path d="M158,128 C164,118 184,118 190,128 C184,138 164,138 158,128 Z" fill="#c7d8f2" />
            <circle cx="136" cy="130" r="4" fill="#2a1d1a" />
            <circle cx="182" cy="130" r="4" fill="#2a1d1a" />
            {/* Párpados pesados */}
            <path d="M110,129 C118,114 140,114 146,129 C138,123 120,123 110,129 Z" fill="#cfa77d" />
            <path d="M156,129 C164,114 186,114 192,129 C184,123 166,123 156,129 Z" fill="#cfa77d" />
            <path d="M110,129 C120,123 138,123 146,129 M156,129 C166,123 184,123 192,129" fill="none" stroke="#2a1d1a" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <g filter={url('felt')}>
            <ellipse cx="152" cy="150" rx="12" ry="10" fill="#c99a76" />
          </g>
          <path d="M138,172 L162,170" stroke="#2a1d1a" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Casco de vidrio + aro */}
        <circle cx="150" cy="118" r="78" fill={url('glass')} />
        <path d="M96,78 C110,58 134,48 156,48" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
        <circle cx="200" cy="72" r="6" fill="#fff" opacity="0.6" />
        <g filter={url('felt')}>
          <path d="M84,160 C110,184 190,184 216,160 L218,176 C190,200 110,200 82,176 Z" fill="#b49cf2" />
          {/* Antena con luz */}
          <rect x="196" y="34" width="5" height="20" fill="#c9c2dc" transform="rotate(20 198 44)" />
        </g>
        <circle className="astro-beacon" cx="206" cy="30" r="7" fill="#d6ff3d" />
      </g>
    </svg>
  )
}
