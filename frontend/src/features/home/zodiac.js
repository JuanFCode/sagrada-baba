// Signos del zodiaco con sus fechas (día, mes) de inicio y un mensaje propio para la sección
// "Tu signo, tu ritual" (con su versión en inglés en los campos *En). ︎ fuerza el glifo en texto (no emoji).
export const SIGNS = [
  { key: 'aries', name: 'Aries', glyph: '♈︎', element: 'Fuego', from: [21, 3], ritual: 'Energía de arranque: hoy va algo intenso y directo.', nameEn: 'Aries', elementEn: 'Fire', ritualEn: 'Kickoff energy: today calls for something intense and direct.' },
  { key: 'tauro', name: 'Tauro', glyph: '♉︎', element: 'Tierra', from: [20, 4], ritual: 'Placer sin prisa. Elige sabor y disfrútalo lento.', nameEn: 'Taurus', elementEn: 'Earth', ritualEn: 'Pleasure, no rush. Pick a flavor and enjoy it slow.' },
  { key: 'geminis', name: 'Géminis', glyph: '♊︎', element: 'Aire', from: [21, 5], ritual: 'Dos ánimos, dos opciones: no tienes que escoger una sola.', nameEn: 'Gemini', elementEn: 'Air', ritualEn: 'Two moods, two options: you don’t have to pick just one.' },
  { key: 'cancer', name: 'Cáncer', glyph: '♋︎', element: 'Agua', from: [21, 6], ritual: 'Plan en casa, cobija y algo suave para el alma.', nameEn: 'Cancer', elementEn: 'Water', ritualEn: 'A night in, a blanket and something gentle for the soul.' },
  { key: 'leo', name: 'Leo', glyph: '♌︎', element: 'Fuego', from: [23, 7], ritual: 'Brillas sin intentarlo. Ve por lo premium.', nameEn: 'Leo', elementEn: 'Fire', ritualEn: 'You shine without trying. Go premium.' },
  { key: 'virgo', name: 'Virgo', glyph: '♍︎', element: 'Tierra', from: [23, 8], ritual: 'Orden y calidad: lo clásico que nunca falla.', nameEn: 'Virgo', elementEn: 'Earth', ritualEn: 'Order and quality: the classic that never fails.' },
  { key: 'libra', name: 'Libra', glyph: '♎︎', element: 'Aire', from: [23, 9], ritual: 'Equilibrio perfecto entre sabor y potencia.', nameEn: 'Libra', elementEn: 'Air', ritualEn: 'The perfect balance between flavor and potency.' },
  { key: 'escorpio', name: 'Escorpio', glyph: '♏︎', element: 'Agua', from: [23, 10], ritual: 'Intensidad total. Nada tibio para ti hoy.', nameEn: 'Scorpio', elementEn: 'Water', ritualEn: 'Full intensity. Nothing lukewarm for you today.' },
  { key: 'sagitario', name: 'Sagitario', glyph: '♐︎', element: 'Fuego', from: [22, 11], ritual: 'Modo aventura: prueba algo que nunca hayas probado.', nameEn: 'Sagittarius', elementEn: 'Fire', ritualEn: 'Adventure mode: try something you’ve never tried.' },
  { key: 'capricornio', name: 'Capricornio', glyph: '♑︎', element: 'Tierra', from: [22, 12], ritual: 'Te lo ganaste. Un premio que dure.', nameEn: 'Capricorn', elementEn: 'Earth', ritualEn: 'You earned it. A reward that lasts.' },
  { key: 'acuario', name: 'Acuario', glyph: '♒︎', element: 'Aire', from: [20, 1], ritual: 'Lo raro y lo nuevo te llaman. Hazles caso.', nameEn: 'Aquarius', elementEn: 'Air', ritualEn: 'The strange and the new are calling. Answer them.' },
  { key: 'piscis', name: 'Piscis', glyph: '♓︎', element: 'Agua', from: [19, 2], ritual: 'Viaje interior: algo suave para soñar despierto.', nameEn: 'Pisces', elementEn: 'Water', ritualEn: 'An inner journey: something soft to daydream.' },
]

// Signo de una fecha (por defecto, hoy).
export function signForDate(date = new Date()) {
  const day = date.getDate()
  const month = date.getMonth() + 1
  // El signo es el último cuyo inicio ya pasó en el año; antes del 20 de enero es Capricornio.
  const byStart = [...SIGNS].sort((a, b) => a.from[1] - b.from[1] || a.from[0] - b.from[0])
  let current = SIGNS.find((s) => s.key === 'capricornio')
  for (const sign of byStart) {
    if (month > sign.from[1] || (month === sign.from[1] && day >= sign.from[0])) current = sign
  }
  return current
}

function dayOfYear(date) {
  return Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86_400_000)
}

// Producto recomendado: cambia cada día y es distinto por signo, siempre con stock.
export function productForSign(sign, products, date = new Date()) {
  const available = products.filter((p) => p.stock !== 0)
  if (available.length === 0) return null
  const index = SIGNS.findIndex((s) => s.key === sign.key)
  return available[(index * 7 + dayOfYear(date)) % available.length]
}
