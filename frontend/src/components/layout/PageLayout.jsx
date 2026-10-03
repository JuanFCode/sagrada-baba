import Navbar from './Navbar'

const WIDTHS = {
  md: 'max-w-3xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
}

// Página interna estándar: navbar fija + contenido centrado con título opcional.
export default function PageLayout({ eyebrow, title, width = 'lg', actions = null, children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-void px-6 md:px-10 pt-32 pb-24">
        <div className={`${WIDTHS[width]} mx-auto`}>
          {(title || actions) && (
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                {eyebrow && <p className="font-impact text-resina text-xs tracking-[0.3em] mb-2">{eyebrow}</p>}
                {title && <h1 className="font-display text-3xl md:text-4xl text-paper">{title}</h1>}
              </div>
              {actions}
            </div>
          )}
          {children}
        </div>
      </main>
    </>
  )
}
