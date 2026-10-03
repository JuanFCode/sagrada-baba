import { useState } from 'react'
import { imageUrl } from '../../lib/format'

// Foto del producto; si no tiene o falla la carga, muestra su emoji.
export default function ProductImage({ product, className = '', emojiClassName = 'text-6xl' }) {
  const [failed, setFailed] = useState(false)
  const src = imageUrl(product.image)

  if (!src || failed) {
    return <span className={emojiClassName}>{product.emoji || '🛍️'}</span>
  }
  return <img src={src} alt={product.name} loading="lazy" onError={() => setFailed(true)} className={className} />
}
