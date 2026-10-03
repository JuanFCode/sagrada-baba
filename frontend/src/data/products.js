// Datos locales para renderizar el catálogo sin depender de la base de datos aún.
// Reflejan el mismo contenido sembrado en backend/prisma/seed.js — una vez conectada
// la base de datos, esto se reemplaza por la llamada a GET /api/products.

export const CATEGORIES = [
  { key: 'vape-nic', label: 'Vaporizadores' },
  { key: 'vape-thc', label: 'Baterías' },
  { key: 'dest-nic', label: 'Accesorios' },
  { key: 'dest-thc', label: 'Destilados' },
]

export const PRODUCTS = [
  { slug: 'vn1', emoji: '💨', image: 'product-lost-mary-5k.jpeg', name: 'LOST MARY 5K PUFF', price: 12000, category: 'vape-nic', tag: 'BESTSELLER' },
  { slug: 'vn2', emoji: '🌊', image: 'product-mtrx-25k.jpeg', name: 'MTRX 25K PUFF', price: 27000, category: 'vape-nic', tag: 'TOP VENTAS' },
  { slug: 'vn3', emoji: '💫', image: 'product-vera-22k.jpeg', name: 'VERA 22K PUFF', price: 22000, category: 'vape-nic', tag: 'PREMIUM' },
  { slug: 'vn4', emoji: '⚡', image: 'product-czar-9k.jpeg', name: 'CZAR 9K PUFF', price: 15000, category: 'vape-nic', tag: 'POPULAR' },
  { slug: 'vn5', emoji: '🔋', image: 'product-vint-50k.jpeg', name: 'VINT 50K PUFF', price: 37000, category: 'vape-nic', tag: 'EDICIÓN ÉLITE', has3dModel: true },
  { slug: 'vt1', emoji: '🔌', image: 'product-brass-usb.jpeg', name: 'BATERÍA BRASS USB', price: 20000, category: 'vape-thc', tag: 'ESENCIAL' },
  { slug: 'vt2', emoji: '⚡', image: 'product-brass-typec.jpeg', name: 'BATERÍA BRASS C', price: 25000, category: 'vape-thc', tag: 'PREMIUM' },
  { slug: 'dn1', emoji: '📄', image: null, name: 'PAPEL OCB', price: 5000, category: 'dest-nic', tag: 'CLÁSICO' },
  { slug: 'dn2', emoji: '🌿', image: null, name: 'PAPEL HIGH HEMP', price: 5000, category: 'dest-nic', tag: 'ORGÁNICO' },
  { slug: 'dn3', emoji: '🚬', image: null, name: 'BLUNTS WRAP X2', price: 3000, category: 'dest-nic', tag: 'PACK X2' },
  { slug: 'dn4', emoji: '🚬', image: null, name: 'BLUNTS WRAP X3', price: 4000, category: 'dest-nic', tag: 'PACK X3' },
  { slug: 'dn5', emoji: '⭕', image: null, name: 'FILTROS', price: 2000, category: 'dest-nic', tag: 'ACCESORIO' },
  { slug: 'dt1', emoji: '💊', image: 'product-capsula-nacional.jpeg', name: 'CÁPSULA NACIONAL', price: 30000, category: 'dest-thc', tag: 'NACIONAL' },
  { slug: 'dt2', emoji: '💎', image: 'product-capsula-importada.jpeg', name: 'CÁPSULA IMPORTADA', price: 45000, category: 'dest-thc', tag: 'IMPORTADA' },
  { slug: 'dt3', emoji: '🔥', image: 'product-sluggers.jpeg', name: 'SLUGGERS DESECHABLE 2ML', price: 160000, category: 'dest-thc', tag: 'TOP TIER', has3dModel: true },
  { slug: 'dt4', emoji: '🍯', image: 'product-whole-melt.jpeg', name: 'WHOLE MELT DESECHABLE 2ML', price: 80000, category: 'dest-thc', tag: 'PREMIUM' },
  { slug: 'dt5', emoji: '🍩', image: 'product-donuts.jpeg', name: 'DONUTS DESECHABLE 2ML', price: 80000, category: 'dest-thc', tag: 'POPULAR' },
  { slug: 'dt6', emoji: '🚀', image: 'product-space-club.jpeg', name: 'SPACE CLUB DESECHABLE 2ML', price: 80000, category: 'dest-thc', tag: 'ESPACIAL' },
  { slug: 'dt7', emoji: '⚡', image: 'product-switch.jpeg', name: 'SWITCH 2 GRAMOS', price: 150000, category: 'dest-thc', tag: '2 GRAMOS', has3dModel: true },
  { slug: 'dt8', emoji: '🧪', image: 'product-kik.jpeg', name: 'KIK KALIBLOOM 4.20G', price: 120000, category: 'dest-thc', tag: 'NUEVO' },
]

export function formatPrice(value) {
  return value.toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })
}
