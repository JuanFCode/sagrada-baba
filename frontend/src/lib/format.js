const priceFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export function formatPrice(value) {
  return priceFormatter.format(value)
}

// `image` puede ser un nombre de archivo en public/images o una URL completa.
export function imageUrl(image) {
  if (!image) return null
  return /^(https?:)?\/\//.test(image) || image.startsWith('/') ? image : `/images/${image}`
}
