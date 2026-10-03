// Debe coincidir con CATEGORIES en backend/src/modules/products/products.schemas.js
export const CATEGORIES = [
  { key: 'vape-nic', label: 'Vaporizadores' },
  { key: 'vape-thc', label: 'Baterías' },
  { key: 'dest-nic', label: 'Accesorios' },
  { key: 'dest-thc', label: 'Destilados' },
]

export function categoryLabel(key) {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key
}
