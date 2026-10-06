import { Link } from 'react-router-dom'
import SceneFog from '../../components/brand/SceneFog'
import Wordmark from '../../components/brand/Wordmark'
import { useT } from '../../i18n/useT'

// Contenedor común de las pantallas de login y registro: la escena del hero de fondo
// con niebla y una tarjeta de vidrio esmerilado encima.
export default function AuthCard({ eyebrow, title, footer, children }) {
  const { t } = useT()
  return (
    <main className="hero-in relative min-h-screen overflow-hidden flex flex-col items-center justify-center gap-6 px-6 py-12">
      <img src="/images/ritual-escena.webp" alt="" className="scene-drift absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />
      <SceneFog />

      <Link to="/" aria-label={t('logo.home')} className="relative hero-drop">
        <Wordmark className="h-24 md:h-28 w-auto drop-shadow-[0_18px_24px_rgba(60,20,90,0.35)]" />
      </Link>

      <div className="relative w-full max-w-md rounded-3xl border border-white/20 bg-void/70 p-8 md:p-10 shadow-2xl backdrop-blur-xl">
        <Link to="/catalogo" className="block w-fit font-heavy font-semibold text-xs text-bruma hover:text-paper">
          {t('auth.back')}
        </Link>
        <span className="mt-6 mb-3 block w-fit -skew-x-6 rounded-lg bg-lime px-3 py-0.5 font-heavy font-black italic uppercase text-xs text-ink">
          {eyebrow}
        </span>
        <h1 className="font-impact text-3xl text-paper mb-8">{title}</h1>
        {children}
        <p className="mt-6 text-center text-sm text-bruma">{footer}</p>
      </div>
    </main>
  )
}
