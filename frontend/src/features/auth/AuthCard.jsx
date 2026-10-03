import { Link } from 'react-router-dom'

// Contenedor común de las pantallas de login y registro.
export default function AuthCard({ eyebrow, title, footer, children }) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-void px-6">
      <div className="w-full max-w-md border border-paper/10 bg-ritual/40 p-8 md:p-10">
        <Link to="/" className="font-mono text-xs text-bruma hover:text-paper">
          ← Volver al catálogo
        </Link>
        <p className="mt-6 font-impact text-resina text-xs tracking-[0.3em] mb-2">{eyebrow}</p>
        <h1 className="font-display text-3xl text-paper mb-8">{title}</h1>
        {children}
        <p className="mt-6 text-center text-sm text-bruma">{footer}</p>
      </div>
    </main>
  )
}
