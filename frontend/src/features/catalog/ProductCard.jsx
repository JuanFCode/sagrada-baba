import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../lib/format'
import AddToCartButton from '../cart/AddToCartButton'
import ProductImage from './ProductImage'

const MAX_TILT = 10

export default function ProductCard({ product }) {
  const cardRef = useRef(null)

  function handleMouseMove(event) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    card.style.transform = `perspective(900px) rotateY(${x * MAX_TILT}deg) rotateX(${-y * MAX_TILT}deg) scale3d(1.03,1.03,1.03)`
    card.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`)
    card.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`)
  }

  function handleMouseLeave() {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)'
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative border border-paper/10 bg-ritual/40 p-4 transition-transform duration-300 ease-out will-change-transform"
      style={{
        backgroundImage:
          'radial-gradient(circle at var(--glow-x,50%) var(--glow-y,50%), rgba(139,63,251,0.18), transparent 60%)',
      }}
    >
      {product.tag && (
        <span className="absolute top-3 left-3 z-10 font-mono text-[10px] tracking-widest text-resina bg-void/70 px-2 py-1">
          {product.tag}
        </span>
      )}
      {product.has3dModel && (
        <span className="absolute top-3 right-3 z-10 font-mono text-[10px] tracking-widest text-glow bg-void/70 px-2 py-1">
          VISOR 3D
        </span>
      )}

      <Link to={`/producto/${product.slug}`} className="block">
        <div className="aspect-square flex items-center justify-center overflow-hidden bg-void/50 mb-4">
          <ProductImage
            product={product}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <h3 className="font-impact text-lg tracking-wide text-paper">{product.name}</h3>
        <p className="mt-1 font-mono text-sm text-brasa">{formatPrice(product.price)}</p>
      </Link>
      <AddToCartButton product={product} size="sm" className="mt-4 w-full" />
    </article>
  )
}
