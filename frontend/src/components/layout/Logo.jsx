import { Link } from 'react-router-dom'
import Wordmark from '../brand/Wordmark'
import { useT } from '../../i18n/useT'

// md: header. lg: footer (con lema).
export default function Logo({ size = 'md', className = '' }) {
  const { t } = useT()
  return (
    <Link to="/" aria-label={t('logo.home')} className={`block ${className}`}>
      {size === 'lg' ? (
        <Wordmark tagline className="w-48 text-white/80" />
      ) : (
        <Wordmark className="h-12 md:h-14 w-auto" />
      )}
    </Link>
  )
}
