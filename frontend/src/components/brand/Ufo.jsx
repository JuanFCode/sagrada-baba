import { useId } from 'react'

// Platillo volador de fieltro con un alien dormilón en la cúpula y un rayo
// abduciendo un vape. Animaciones: clases ufo-* en index.css.
export default function Ufo({ className = '' }) {
  const uid = useId().replace(/:/g, '')
  const id = (name) => `ufo-${name}-${uid}`
  const url = (name) => `url(#${id(name)})`
  const lights = [88, 128, 172, 216, 256]

  return (
    <svg viewBox="0 0 340 420" className={`ufo ${className}`} role="img" aria-label="Platillo volador de Sagrada Baba">
      <defs>
        <filter id={id('felt')} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="5" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#fff" surfaceScale="1.6" result="light">
            <feDistantLight azimuth="225" elevation="55" />
          </feDiffuseLighting>
          <feComposite in="light" in2="SourceGraphic" operator="arithmetic" k1="1.2" k2="0" k3="0" k4="0" result="tex" />
          <feComposite in="tex" in2="SourceAlpha" operator="in" />
        </filter>
        <linearGradient id={id('beam')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6ff3d" stopOpacity="0.7" />
          <stop offset="1" stopColor="#d6ff3d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('disc')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d3ee" />
          <stop offset="0.5" stopColor="#9d8fd0" />
          <stop offset="1" stopColor="#4c3d8f" />
        </linearGradient>
        <radialGradient id={id('dome')} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#e0f2fe" stopOpacity="0.55" />
          <stop offset="1" stopColor="#38bdf8" stopOpacity="0.18" />
        </radialGradient>
        <filter id={id('glow')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <g className="ufo-hover">
        {/* Rayo tractor */}
        <path className="ufo-beam" d="M126,150 L214,150 L300,410 L40,410 Z" fill={url('beam')} />

        {/* Vape siendo abducido */}
        <g className="ufo-cargo">
          <g filter={url('felt')}>
            <rect x="156" y="282" width="28" height="70" rx="10" fill="#2a1d4a" />
            <rect x="162" y="268" width="16" height="18" rx="5" fill="#b49cf2" />
            <rect x="160" y="300" width="20" height="26" rx="4" fill="#ff7a1a" />
          </g>
        </g>

        {/* Cúpula con alien dormilón */}
        <g filter={url('felt')}>
          <ellipse cx="170" cy="96" rx="40" ry="34" fill="#5fd068" />
          <ellipse cx="146" cy="70" rx="7" ry="16" fill="#5fd068" transform="rotate(-25 146 70)" />
          <ellipse cx="194" cy="70" rx="7" ry="16" fill="#5fd068" transform="rotate(25 194 70)" />
        </g>
        <g className="ufo-alien-eyes">
          <path d="M146,96 C152,86 166,86 170,96 C164,104 150,104 146,96 Z" fill="#111" />
          <path d="M172,96 C176,86 190,86 196,96 C190,104 176,104 172,96 Z" fill="#111" />
          <path d="M144,96 C152,88 166,88 172,96 C164,92 150,92 144,96 Z M170,96 C178,88 192,88 198,96 C190,92 176,92 170,96 Z" fill="#4cb757" />
        </g>
        <path className="ufo-dome" d="M110,120 C110,60 230,60 230,120 Z" fill={url('dome')} />
        <path d="M128,92 C134,74 150,66 166,64" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />

        {/* Disco */}
        <g filter={url('felt')}>
          <ellipse cx="170" cy="132" rx="150" ry="36" fill={url('disc')} />
          <ellipse cx="170" cy="122" rx="120" ry="18" fill="#e7e2f7" />
          <ellipse cx="170" cy="152" rx="60" ry="12" fill="#3b2f73" />
        </g>
        {lights.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={i === 0 || i === lights.length - 1 ? 138 : 146} r="9" fill="#ffd36e" opacity="0.6" filter={url('glow')} />
            <circle
              className="ufo-light"
              style={{ animationDelay: `${i * 0.25}s` }}
              cx={x}
              cy={i === 0 || i === lights.length - 1 ? 138 : 146}
              r="6.5"
              fill="#ffd36e"
            />
          </g>
        ))}
      </g>
    </svg>
  )
}
