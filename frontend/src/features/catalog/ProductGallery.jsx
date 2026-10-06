import { useState } from 'react'
import { imageUrl } from '../../lib/format'
import ProductImage from './ProductImage'
import { useT } from '../../i18n/useT'

// Portada (foto recortada) sobre cielo estrellado con borde degradado + miniaturas.
// Sin fotos, muestra el emoji del producto.
export default function ProductGallery({ product }) {
  const photos = [product.image, ...(product.images ?? [])].filter(Boolean)
  const [active, setActive] = useState(0)
  const current = photos[active]
  const { t } = useT()

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-3xl bg-gradient-to-br from-fuchsia-300 via-sky-300 to-violet-300 p-[2px]">
        <div className="bg-starfield relative aspect-[10/7] flex items-center justify-center overflow-hidden rounded-[calc(1.5rem-2px)]">
          <ProductImage
            key={current}
            product={{ ...product, image: current }}
            className="max-h-[86%] max-w-[80%] object-contain"
            emojiClassName="text-9xl"
          />
        </div>
      </div>
      {photos.length > 1 && (
        <div className="flex flex-wrap gap-3">
          {photos.map((photo, index) => (
            <button
              key={photo}
              onClick={() => setActive(index)}
              aria-label={t('gallery.photo', { n: index + 1 })}
              className={`h-24 w-28 overflow-hidden rounded-xl border-2 bg-black p-1 ${
                index === active ? 'border-fuchsia-200' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={imageUrl(photo)} alt="" loading="lazy" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
