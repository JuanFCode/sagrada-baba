import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../features/auth/auth.store'
import CartButton from '../../features/cart/CartButton'
import { useCategories } from '../../features/store/store.store'
import AnnouncementBar from './AnnouncementBar'

const linkClass = ({ isActive }) => `transition-colors ${isActive ? 'text-brasa' : 'hover:text-paper'}`

function AccountLinks({ className = '' }) {
  const { isAuthenticated, user, logout } = useAuthStore()

  if (!isAuthenticated) {
    return (
      <div className={className}>
        <Link to="/login" className="hover:text-paper">
          Ingresar
        </Link>
        <Link to="/registro" className="hover:text-paper">
          Crear cuenta
        </Link>
      </div>
    )
  }
  return (
    <div className={className}>
      <Link to="/mis-pedidos" className="hover:text-paper">
        Mis pedidos
      </Link>
      {user?.isAdmin && (
        <Link to="/admin" className="text-resina hover:text-paper">
          Admin
        </Link>
      )}
      <button onClick={logout} className="text-left hover:text-brasa">
        Salir
      </button>
    </div>
  )
}

export default function Header() {
  const categories = useCategories()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40">
      <AnnouncementBar />
      <div className="flex items-center justify-between gap-6 px-5 md:px-10 h-16 bg-void/85 backdrop-blur-md border-b border-paper/10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menú"
            aria-expanded={menuOpen}
            className="lg:hidden h-10 w-10 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-0.5 w-6 bg-paper transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-6 bg-paper transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-paper transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
          <Link to="/" className="font-display text-lg md:text-xl tracking-widest text-paper whitespace-nowrap">
            SAGRADA <span className="text-brasa">BABA</span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-7 font-impact text-base tracking-widest text-bruma">
          {categories.map((category) => (
            <NavLink key={category.slug} to={`/categoria/${category.slug}`} className={linkClass}>
              {category.name.toUpperCase()}
            </NavLink>
          ))}
          <NavLink to="/info" className={linkClass}>
            INFO
          </NavLink>
        </nav>

        <div className="flex items-center gap-4 font-mono text-xs text-bruma">
          <AccountLinks className="hidden lg:flex items-center gap-4" />
          <CartButton />
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden bg-ritual border-b border-paper/10 px-6 py-6 flex flex-col gap-5 max-h-[80vh] overflow-y-auto">
          {categories.map((category) => (
            <NavLink key={category.slug} to={`/categoria/${category.slug}`} className={({ isActive }) => `font-impact text-2xl tracking-widest ${isActive ? 'text-brasa' : 'text-paper'}`}>
              {category.name.toUpperCase()}
            </NavLink>
          ))}
          <NavLink to="/info" className="font-impact text-2xl tracking-widest text-paper">
            INFO
          </NavLink>
          <Link to="/seguimiento" className="font-impact text-2xl tracking-widest text-paper">
            RASTREAR PEDIDO
          </Link>
          <AccountLinks className="flex flex-col gap-3 pt-4 border-t border-paper/10 font-mono text-sm text-bruma" />
        </nav>
      )}
    </header>
  )
}
