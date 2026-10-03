import { Link } from 'react-router-dom'
import Wordmark from '../brand/Wordmark'

// md: header. lg: footer (con lema).
export default function Logo({ size = 'md', className = '' }) {
  return (
    <Link to="/" aria-label="Sagrada Baba, inicio" className={`block ${className}`}>
      {size === 'lg' ? (
        <Wordmark tagline className="h-24 w-auto text-white/80" />
      ) : (
        <Wordmark className="h-10 md:h-12 w-auto" />
      )}
    </Link>
  )
}
