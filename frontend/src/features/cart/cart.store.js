import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const MAX_QUANTITY = 20

// Tope por línea: el stock (si el producto lo controla) y el máximo que acepta el API.
function limitFor(product) {
  return product.stock == null ? MAX_QUANTITY : Math.min(product.stock, MAX_QUANTITY)
}

// El carrito vive en el navegador (localStorage). Guarda una copia del precio solo
// para mostrarlo; el total real lo calcula el servidor al crear el pedido.
export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      isOpen: false,

      add: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.slug === product.slug)
          const nextQuantity = Math.min((existing?.quantity ?? 0) + quantity, limitFor(product))
          if (nextQuantity <= 0) return state
          const line = {
            slug: product.slug,
            name: product.name,
            nameEn: product.nameEn ?? null,
            price: product.price,
            image: product.image,
            emoji: product.emoji,
            stock: product.stock ?? null,
            quantity: nextQuantity,
          }
          return {
            isOpen: true,
            items: existing
              ? state.items.map((item) => (item.slug === product.slug ? line : item))
              : [...state.items, line],
          }
        }),

      setQuantity: (slug, quantity) =>
        set((state) => ({
          items: state.items
            .map((item) => (item.slug === slug ? { ...item, quantity: Math.min(quantity, limitFor(item)) } : item))
            .filter((item) => item.quantity > 0),
        })),

      remove: (slug) => set((state) => ({ items: state.items.filter((item) => item.slug !== slug) })),

      // Actualiza precio/stock con datos frescos del API y quita lo que ya no existe.
      sync: (products) =>
        set((state) => {
          const bySlug = new Map(products.map((p) => [p.slug, p]))
          return {
            items: state.items
              .filter((item) => bySlug.has(item.slug))
              .map((item) => {
                const fresh = bySlug.get(item.slug)
                return {
                  ...item,
                  name: fresh.name,
                  price: fresh.price,
                  image: fresh.image,
                  emoji: fresh.emoji,
                  stock: fresh.stock ?? null,
                  quantity: Math.min(item.quantity, limitFor(fresh)),
                }
              })
              .filter((item) => item.quantity > 0),
          }
        }),

      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: 'sagrada-baba-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
)

export const selectCount = (state) => state.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectSubtotal = (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
