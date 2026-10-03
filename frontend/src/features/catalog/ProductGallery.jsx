import { useState } from 'react'
import { imageUrl } from '../../lib/format'
import ProductImage from './ProductImage'

// Portada + galería con miniaturas. Sin fotos, muestra el emoji del producto.
export default function ProductGallery({ product }) {
  const photos = [product.image, ...(product.images ?? [])].filter(Boolean)
  const [active, setActive] = useState(0)
  const current = photos[active]

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square flex items-center justify-center overflow-hidden border border-paper/10 bg-ritual/40">
        <ProductImage key={current} product={{ ...product, image: current }} className="h-full w-full object-cover" emojiClassName="text-9xl" />
      </div>
      {photos.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {photos.map((photo, index) => (
            <button
              key={photo}
              onClick={() => setActive(index)}
              aria-label={`Ver foto ${index + 1}`}
              className={`aspect-square overflow-hidden border ${index === active ? 'border-brasa' : 'border-paper/10 hover:border-paper/40'}`}
            >
              <img src={imageUrl(photo)} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
