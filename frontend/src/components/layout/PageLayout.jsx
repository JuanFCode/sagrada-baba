import Header from './Header'
import Footer from './Footer'

const WIDTHS = {
  md: 'max-w-3xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
  full: 'max-w-7xl',
}

// Página interna estándar: header fijo + contenido centrado con título opcional + footer.
export default function PageLayout({ eyebrow, title, width = 'lg', actions = null, children }) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-void px-5 md:px-10 pt-12 pb-24">
        <div className={`${WIDTHS[width]} mx-auto`}>
          {(title || actions) && (
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                {eyebrow && <p className="font-impact text-resina text-sm tracking-[0.3em] mb-1">{eyebrow}</p>}
                {title && <h1 className="font-impact text-5xl md:text-6xl tracking-wide text-paper leading-none">{title}</h1>}
              </div>
              {actions}
            </div>
          )}
          {children}
        </div>
      </main>
      <Footer />
    </>
  )
}
