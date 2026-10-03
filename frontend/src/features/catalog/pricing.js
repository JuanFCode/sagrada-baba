// % de descuento cuando hay precio anterior mayor al actual (0 si no hay oferta).
export function discountPercent({ price, compareAtPrice }) {
  return compareAtPrice > price ? Math.round((1 - price / compareAtPrice) * 100) : 0
}
