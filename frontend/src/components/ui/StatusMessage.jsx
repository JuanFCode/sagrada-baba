import Button from './Button'

// Estado de carga / error reutilizable para cualquier vista que pida datos.
export default function StatusMessage({ loading, error, onRetry, loadingText = 'Cargando…' }) {
  if (loading) {
    return (
      <p className="font-mono text-sm text-bruma animate-pulse">
        {loadingText} <span className="opacity-70">(si el servidor estaba dormido puede tardar ~1 min)</span>
      </p>
    )
  }
  if (error) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <p className="font-mono text-sm text-brasa">{error.message}</p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            REINTENTAR
          </Button>
        )}
      </div>
    )
  }
  return null
}
