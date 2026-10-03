// Datos del negocio. Se pueden sobreescribir con variables VITE_* (ver .env.example).
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '573147704404'
const COUNTRY_CODE = '57'

// wa.me exige indicativo: un celular colombiano de 10 dígitos (3xx…) se completa con 57.
export function toWhatsappPhone(phone) {
  const digits = String(phone).replace(/\D/g, '')
  return digits.length === 10 && digits.startsWith('3') ? COUNTRY_CODE + digits : digits
}

export function whatsappUrl(message, phone = WHATSAPP_NUMBER) {
  return `https://wa.me/${toWhatsappPhone(phone)}?text=${encodeURIComponent(message)}`
}
