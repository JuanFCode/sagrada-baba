const COUNTRY_CODE = '57'

// wa.me exige indicativo: un celular colombiano de 10 dígitos (3xx…) se completa con 57.
export function toWhatsappPhone(phone) {
  const digits = String(phone).replace(/\D/g, '')
  return digits.length === 10 && digits.startsWith('3') ? COUNTRY_CODE + digits : digits
}

// El número del negocio sale de los ajustes (useSettings().whatsappNumber).
export function whatsappUrl(phone, message) {
  return `https://wa.me/${toWhatsappPhone(phone)}?text=${encodeURIComponent(message)}`
}
