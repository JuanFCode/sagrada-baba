import { Link } from 'react-router-dom'
import Wordmark from '../brand/Wordmark'

const SIZES = {
  md: 'h-12 md:h-14',
  lg: 'h-24',
}

export default function Logo({ size = 'md', className = '' }) {
  return (
    <Link to="/" aria-label="Sagrada Baba, inicio" className={`block ${className}`}>
      <Wordmark className={`${SIZES[size]} w-auto drop-shadow-[0_0_14px_rgba(180,156,255,0.35)]`} />
    </Link>
  )
}
