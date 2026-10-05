import { useEffect } from 'react'

// Ventana modal genérica. Cierra con Escape o clic en el fondo.
export default function Modal({ title, onClose, children, width = 'max-w-2xl' }) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 md:p-10">
      <button aria-label="Cerrar" className="fixed inset-0 bg-void/80 backdrop-blur-sm" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className={`relative w-full ${width} rounded-3xl border border-paper/10 bg-ritual p-6 md:p-8`}>
        <h2 className="font-impact text-2xl text-paper mb-6">{title}</h2>
        {children}
      </div>
    </div>
  )
}
