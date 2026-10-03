import { Link } from 'react-router-dom'

// Emblema circular de la babosa + nombre en itálica gruesa.
export default function Logo({ size = 'md', className = '' }) {
  const emblem = size === 'lg' ? 'h-16 w-16' : 'h-11 w-11'
  const text = size === 'lg' ? 'text-3xl' : 'text-xl md:text-2xl'

  return (
    <Link to="/" aria-label="Sagrada Baba, inicio" className={`flex items-center gap-3 ${className}`}>
      <img
        src="/images/logo-premium.jpeg"
        alt=""
        className={`${emblem} rounded-full object-cover object-[50%_62%] ring-2 ring-gold/80 shadow-[0_0_18px_rgba(255,184,28,0.45)]`}
      />
      <span className={`font-heavy font-black italic uppercase leading-[0.8] tracking-tight ${text}`}>
        <span className="block bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-transparent">Sagrada</span>
        <span className="block bg-gradient-to-b from-gold to-amber-600 bg-clip-text text-transparent">Baba</span>
      </span>
    </Link>
  )
}
