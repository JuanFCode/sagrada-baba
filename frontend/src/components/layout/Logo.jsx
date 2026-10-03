import { Link } from 'react-router-dom'
import Wordmark from '../brand/Wordmark'

// md: header (versión compacta, sin anillo ni destellos). lg: footer (completa con lema).
export default function Logo({ size = 'md', className = '' }) {
  return (
    <Link to="/" aria-label="Sagrada Baba, inicio" className={`block ${className}`}>
      {size === 'lg' ? (
        <Wordmark tagline className="h-36 w-auto text-white/80" />
      ) : (
        <Wordmark compact className="h-12 md:h-14 w-auto" />
      )}
    </Link>
  )
}
