import { Link } from 'react-router-dom'
import { whatsappUrl } from '../../lib/config'
import { useAuthStore } from '../../features/auth/auth.store'
import { useCategories, useSettings } from '../../features/store/store.store'
import NewsletterForm from '../../features/home/NewsletterForm'
import Logo from './Logo'
import SlimeEdge from '../brand/SlimeEdge'
import Reveal from '../ui/Reveal'
import { useT } from '../../i18n/useT'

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
  const { t, tx } = useT()
  const categories = useCategories()
  const { whatsappNumber, instagramUrl, tiktokUrl } = useSettings()
  const { isAuthenticated, logout } = useAuthStore()

  const socials = [
    ['WhatsApp', whatsappUrl(whatsappNumber, t('wa.hello'))],
    ['Instagram', instagramUrl],
    ['TikTok', tiktokUrl],
  ].filter(([, url]) => url)

  return (
    <footer className="relative overflow-hidden bg-ink px-6 md:px-10 pt-36 md:pt-40 pb-10">
      {/* La baba del logo cae sobre el footer */}
      <SlimeEdge />
      <div className="orb-float pointer-events-none absolute -bottom-32 -right-24 h-[380px] w-[380px] rounded-full bg-cosmos/25 blur-[120px]" />
      <Reveal className="stagger relative max-w-7xl mx-auto grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-6 text-sm text-white/60 max-w-xs">
            {t('footer.about')}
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

        <Column title={t('footer.shop')}>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link to={`/categoria/${category.slug}`} className={linkClass}>
                {tx(category, 'name')}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/catalogo" className={linkClass}>
              {t('footer.viewAll')}
            </Link>
          </li>
        </Column>

        <Column title={t('footer.help')}>
          <li>
            <Link to="/info" className={linkClass}>
              {t('footer.payments')}
            </Link>
          </li>
          <li>
            <Link to="/seguimiento" className={linkClass}>
              {t('footer.track')}
            </Link>
          </li>
          <li>
            <Link to={isAuthenticated ? '/mis-pedidos' : '/login'} className={linkClass}>
              {isAuthenticated ? t('footer.myOrders') : t('footer.signIn')}
            </Link>
          </li>
          {isAuthenticated && (
            <li>
              <button onClick={logout} className={linkClass}>
                {t('footer.signOut')}
              </button>
            </li>
          )}
        </Column>

        <div>
          <h3 className="font-heavy font-black uppercase text-white tracking-tight mb-4">{t('footer.join')}</h3>
          <p className="text-sm text-white/60 mb-4">{t('footer.joinText')}</p>
          <NewsletterForm />
        </div>
      </Reveal>

      <div className="relative max-w-7xl mx-auto mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 justify-between text-xs text-white/40">
        <p>© {new Date().getFullYear()} Sagrada Baba. {t('footer.rights')}</p>
        <p>{t('footer.legal')}</p>
      </div>
    </footer>
  )
}
