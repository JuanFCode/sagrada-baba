import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/format'
import SectionTitle from './SectionTitle'

// Tarjetas grandes por categoría: foto, nombre, descripción y llamado a la acción.
export default function CategoryShowcase({ categories }) {
  if (categories.length === 0) return null

  return (
    <section className="px-5 md:px-10 py-24">
      <div className="max-w-7xl mx-auto">
        <SectionTitle eyebrow="EXPLORA" title="CATEGORÍAS" />
        <div className="grid sm:grid-cols-2 gap-5">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/categoria/${category.slug}`}
              className="group relative aspect-[16/10] overflow-hidden border border-paper/10 bg-ritual"
            >
              {category.image && (
                <img
                  src={imageUrl(category.image)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="font-impact text-5xl md:text-6xl tracking-wide text-paper leading-none">
                  {category.name.toUpperCase()}
                </h3>
                {category.description && <p className="mt-3 max-w-md text-bruma">{category.description}</p>}
                <span className="inline-block mt-5 font-impact tracking-widest text-brasa group-hover:text-paper transition-colors">
                  VER {category.name.toUpperCase()} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
