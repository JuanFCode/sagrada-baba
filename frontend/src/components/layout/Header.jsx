import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { whatsappUrl } from '../../lib/config'
import { useAuthStore } from '../../features/auth/auth.store'
import CartButton from '../../features/cart/CartButton'
import { useCategories, useSettings } from '../../features/store/store.store'
import AnnouncementBar from './AnnouncementBar'
import Logo from './Logo'
import LangToggle from '../../i18n/LangToggle'
import { useT } from '../../i18n/useT'

const navItem = 'font-heavy font-extrabold uppercase text-[15px] tracking-tight text-white hover:text-lime transition-colors'

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function CatalogDropdown({ categories }) {
  const { t, tx } = useT()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (event) => !ref.current?.contains(event.target) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className={`${navItem} flex items-center gap-1`} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {t('nav.catalog')} <Chevron />
      </button>
      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50">
          <div className="min-w-56 rounded-2xl bg-white p-2 shadow-2xl">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/categoria/${category.slug}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 font-heavy font-bold text-ink hover:bg-cloud"
              >
                {tx(category, 'name')}
              </Link>
            ))}
            <Link to="/catalogo" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 font-heavy font-extrabold text-cosmos hover:bg-cloud">
              {t('nav.viewAll')}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

// overlay: transparente sobre el hero (inicio) y oscuro al hacer scroll. Si no, oscuro fijo arriba.
export default function Header({ overlay = false }) {
  const { t, tx } = useT()
  const categories = useCategories()
  const { whatsappNumber } = useSettings()
  const { isAuthenticated, user } = useAuthStore()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    if (!overlay) return
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [overlay])

  const solid = !overlay || scrolled || menuOpen
  const contact = whatsappUrl(whatsappNumber, t('wa.order'))

  return (
    <header className={`${overlay ? 'fixed' : 'sticky'} top-0 inset-x-0 z-40`}>
      <AnnouncementBar />
      <div
        className={`flex items-center justify-between gap-6 px-5 md:px-8 h-20 transition-colors duration-300 ${
          solid ? 'bg-ink/95 backdrop-blur-md shadow-lg' : 'bg-gradient-to-b from-black/60 to-transparent'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            className="xl:hidden h-10 w-10 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-0.5 w-6 bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-6 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-white transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
          <Logo />
        </div>

        <nav className="hidden xl:flex items-center gap-7">
          <NavLink to="/catalogo" className={navItem}>
            {t('nav.shop')}
          </NavLink>
          <Link
            to="/#exitos"
            className="font-heavy font-black italic uppercase text-[15px] bg-white text-ink px-3 py-1 rounded-md -skew-x-6 hover:bg-lime transition-colors"
          >
            {t('nav.bestsellers')}
          </Link>
          <CatalogDropdown categories={categories} />
          <NavLink to="/info" className={navItem}>
            {t('nav.info')}
          </NavLink>
          <a href={contact} target="_blank" rel="noopener noreferrer" className={navItem}>
            {t('nav.contact')}
          </a>
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <LangToggle className="hidden sm:flex" />
          <button aria-label={t('nav.search')} onClick={() => navigate('/catalogo?buscar=1')} className="hidden sm:block text-white hover:text-lime">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <CartButton />
          <Link
            to={isAuthenticated ? (user?.isAdmin ? '/admin' : '/mis-pedidos') : '/registro'}
            className="hidden md:inline-block font-heavy font-extrabold uppercase text-sm text-white border-2 border-white rounded-full px-5 py-2 hover:bg-white hover:text-ink transition-colors"
          >
            {isAuthenticated ? (user?.isAdmin ? t('nav.admin') : t('nav.account')) : t('nav.join')}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <nav className="xl:hidden bg-ink border-t border-white/10 px-6 py-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          <LangToggle className="self-start" />
          <Link to="/catalogo" className="font-heavy font-black italic uppercase text-2xl text-white">
            {t('nav.shop')}
          </Link>
          <Link to="/#exitos" className="font-heavy font-black italic uppercase text-2xl text-lime">
            {t('nav.bestsellers')}
          </Link>
          {categories.map((category) => (
            <Link key={category.slug} to={`/categoria/${category.slug}`} className="font-heavy font-extrabold uppercase text-lg text-white/80 pl-4">
              {tx(category, 'name')}
            </Link>
          ))}
          <Link to="/info" className="font-heavy font-black italic uppercase text-2xl text-white">
            {t('nav.info')}
          </Link>
          <Link
            to={isAuthenticated ? '/mis-pedidos' : '/registro'}
            className="mt-2 text-center font-heavy font-extrabold uppercase text-white border-2 border-white rounded-full px-5 py-3"
          >
            {isAuthenticated ? t('nav.account') : t('nav.join')}
          </Link>
          {!isAuthenticated && (
            <Link to="/login" className="text-center font-heavy font-bold text-white/70">
              {t('nav.haveAccount')}
            </Link>
          )}
        </nav>
      )}
    </header>
  )
}
