import Button from './Button'
import { useT } from '../../i18n/useT'

// Estado de carga / error reutilizable para cualquier vista que pida datos.
export default function StatusMessage({ loading, error, onRetry, loadingText }) {
  const { t } = useT()
  if (loading) {
    return (
      <p className="font-mono text-sm text-bruma animate-pulse">
        {loadingText ?? t('status.loading')} <span className="opacity-70">{t('status.slow')}</span>
      </p>
    )
  }
  if (error) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <p className="font-mono text-sm text-brasa">{error.message}</p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            {t('status.retry')}
          </Button>
        )}
      </div>
    )
  }
  return null
}
