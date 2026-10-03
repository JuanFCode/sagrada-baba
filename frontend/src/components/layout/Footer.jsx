import { Link } from 'react-router-dom'
import { whatsappUrl } from '../../lib/config'
import { useAuthStore } from '../../features/auth/auth.store'
import { useCategories, useSettings } from '../../features/store/store.store'
import NewsletterForm from '../../features/home/NewsletterForm'
import Logo from './Logo'

function Column({ title, children }) {
  return (
    <div>
      <h3 className="font-heavy font-black uppercase text-white tracking-tight mb-4">{title}</h3>
      <ul className="space-y-2.5 text-sm text-white/60">{children}</ul>
    </div>
  )
}

const linkClass = 'hover:text-lime transition-colors'

export default function Footer() {
  const categories = useCategories()
  const { whatsappNumber, instagramUrl, tiktokUrl } = useSettings()
  const { isAuthenticated, logout } = useAuthStore()

  const socials = [
    ['WhatsApp', whatsappUrl(whatsappNumber, 'Hola!')],
    ['Instagram', instagramUrl],
    ['TikTok', tiktokUrl],
  ].filter(([, url]) => url)

  return (
    <footer className="bg-ink px-6 md:px-10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-6 text-sm text-white/60 max-w-xs">
            Vapes, baterías, destilados y accesorios. Entregas discretas y pago contra entrega.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-4 py-1.5 font-heavy font-bold text-xs uppercase text-white hover:bg-white hover:text-ink transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <Column title="Tienda">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link to={`/categoria/${category.slug}`} className={linkClass}>
                {category.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/catalogo" className={linkClass}>
              Ver todo
            </Link>
          </li>
        </Column>

        <Column title="Ayuda">
          <li>
            <Link to="/seguimiento" className={linkClass}>
              Rastrear pedido
            </Link>
          </li>
          <li>
            <Link to="/info" className={linkClass}>
              Pagos y entregas
            </Link>
          </li>
          <li>
            <Link to={isAuthenticated ? '/mis-pedidos' : '/login'} className={linkClass}>
              {isAuthenticated ? 'Mis pedidos' : 'Ingresar'}
            </Link>
          </li>
          {isAuthenticated && (
            <li>
              <button onClick={logout} className={linkClass}>
                Cerrar sesión
              </button>
            </li>
          )}
        </Column>

        <div>
          <h3 className="font-heavy font-black uppercase text-white tracking-tight mb-4">Únete al ritual</h3>
          <p className="text-sm text-white/60 mb-4">Lanzamientos y promos antes que nadie.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 justify-between text-xs text-white/40">
        <p>© {new Date().getFullYear()} Sagrada Baba. Todos los derechos reservados.</p>
        <p>Venta exclusiva a mayores de 18 años. Los productos con nicotina generan adicción.</p>
      </div>
    </footer>
  )
}
