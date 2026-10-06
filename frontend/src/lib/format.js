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

const DATE_OPTIONS = { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Bogota' }
const dateTimeFormatters = {
  es: new Intl.DateTimeFormat('es-CO', DATE_OPTIONS),
  en: new Intl.DateTimeFormat('en-US', DATE_OPTIONS),
}

export function formatDateTime(value, lang = 'es') {
  return (dateTimeFormatters[lang] ?? dateTimeFormatters.es).format(new Date(value))
}
