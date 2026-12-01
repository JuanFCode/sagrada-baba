import SceneFog from '../brand/SceneFog'

const SCENE_IMAGE = '/images/ritual-escena.webp'

// Cabecera de las páginas internas con el estilo del hero: la escena de rocas y cielo
// pastel (o `image`, ej. la foto de una categoría), niebla animada, etiqueta píldora
// lila y título grande. Va debajo del header transparente (`<Header overlay />`).
// `children` va debajo del título (descripción, migas de pan…).
// `dark`: para páginas de fondo negro (como la tienda): la foto se oscurece, funde a negro
// y la niebla pasa a nebulosa lila tenue en vez de humo blanco.
export default function SceneBanner({ eyebrow, title, image = SCENE_IMAGE, width = 'max-w-7xl', dark = false, children }) {
  return (
    <section className={`hero-in relative overflow-hidden px-5 md:px-10 pt-32 md:pt-40 pb-14 md:pb-20 ${dark ? 'bg-black' : ''}`}>
      <img src={image} alt="" className={`scene-drift absolute inset-0 h-full w-full object-cover ${dark ? 'opacity-55' : ''}`} />
      <div className={`absolute inset-0 bg-gradient-to-b ${dark ? 'from-black/60 via-black/30 to-black' : 'from-black/35 via-black/10 to-void'}`} />
      <SceneFog cosmic={dark} />

      <div className={`relative ${width} mx-auto`}>
        {eyebrow && (
          <span className="hero-item inline-block -skew-x-6 rounded-lg bg-gradient-to-r from-lime via-lime to-fuchsia-300 px-4 py-1 font-heavy font-black italic uppercase text-sm md:text-lg text-ink shadow-lg">
            {eyebrow}
          </span>
        )}
        {title && (
          <h1 className="hero-rise-in mt-3 font-heavy font-black uppercase text-white text-4xl sm:text-5xl md:text-7xl leading-[0.95] tracking-tighter drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
            {title}
          </h1>
        )}
        {children}
      </div>
    </section>
  )
}
