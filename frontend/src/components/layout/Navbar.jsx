import { Link } from 'react-router-dom'
import { useAuthStore } from '../../features/auth/auth.store'
import CartButton from '../../features/cart/CartButton'

const navLink = 'hover:text-paper transition-colors'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore()

  return (
    <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between gap-4 px-6 md:px-10 py-5 bg-void/60 backdrop-blur-md border-b border-paper/10">
      <Link to="/" className="font-display text-lg tracking-widest text-paper">
        SAGRADA <span className="text-brasa">BABA</span>
      </Link>

      <nav className="hidden md:flex items-center gap-8 font-impact text-sm tracking-widest text-bruma">
        <Link to="/#catalogo" className={navLink}>
          Catálogo
        </Link>
        {isAuthenticated ? (
          <Link to="/mis-pedidos" className={navLink}>
            Mis pedidos
          </Link>
        ) : (
          <Link to="/seguimiento" className={navLink}>
            Rastrear pedido
          </Link>
        )}
        {user?.isAdmin && (
          <Link to="/admin" className={navLink}>
            Admin
          </Link>
        )}
      </nav>

      <div className="flex items-center gap-3 font-mono text-xs">
        <CartButton />
        {isAuthenticated ? (
          <>
            <span className="hidden lg:inline text-resina">{user?.name}</span>
            <button
              onClick={logout}
              className="px-4 py-2 border border-paper/20 text-paper hover:border-brasa hover:text-brasa transition-colors"
            >
              Salir
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="px-4 py-2 border border-paper/20 text-paper hover:border-glow hover:text-glow transition-colors"
            >
              Ingresar
            </Link>
            <Link
              to="/registro"
              className="hidden sm:inline px-4 py-2 bg-glow text-void font-semibold hover:bg-brasa transition-colors"
            >
              Registrarse
            </Link>
          </>
        )}
      </div>
    </header>
  )
}
