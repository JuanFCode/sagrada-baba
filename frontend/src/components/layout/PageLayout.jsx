import Header from './Header'
import Footer from './Footer'
import SceneBanner from './SceneBanner'

const WIDTHS = {
  md: 'max-w-3xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
  full: 'max-w-7xl',
}

// Página interna estándar. Con `title`: cabecera de escena (estilo del hero) bajo el
// header transparente; sin título: header oscuro fijo arriba. Luego el contenido
// centrado y el footer. `actions` va alineado a la derecha sobre el contenido.
export default function PageLayout({ eyebrow, title, width = 'lg', actions = null, children }) {
  return (
    <>
      <Header overlay={Boolean(title)} />
      {title && <SceneBanner eyebrow={eyebrow} title={title} width={WIDTHS[width]} />}
      <main className={`min-h-[60vh] bg-void px-5 md:px-10 pb-24 ${title ? 'pt-6 md:pt-10' : 'pt-12'}`}>
        <div className={`${WIDTHS[width]} mx-auto`}>
          {actions && <div className="flex flex-wrap justify-end gap-3 mb-8">{actions}</div>}
          {children}
        </div>
      </main>
      <Footer />
    </>
  )
}
