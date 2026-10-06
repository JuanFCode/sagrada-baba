import { create } from 'zustand'
import { getSettings, listCategories } from './store.api'

// Defaults mientras carga (o si el API está dormido): la tienda nunca queda sin WhatsApp.
const FALLBACK_SETTINGS = {
  announcement: '',
  announcementEn: '',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '573147704404',
  instagramUrl: '',
  tiktokUrl: '',
  shippingFee: 0,
  heroCharacterImage: 'personaje-principal.webp',
  crewImages: [],
}

// Datos globales de la tienda: ajustes y categorías activas. Se cargan una vez al iniciar.
export const useStore = create((set) => ({
  settings: FALLBACK_SETTINGS,
  categories: [],
  loaded: false,

  load: async () => {
    const [settings, categories] = await Promise.allSettled([getSettings(), listCategories()])
    set((state) => ({
      settings: settings.status === 'fulfilled' ? settings.value : state.settings,
      categories: categories.status === 'fulfilled' ? categories.value : state.categories,
      loaded: true,
    }))
  },

  setSettings: (settings) => set({ settings }),
}))

export const useSettings = () => useStore((state) => state.settings)
export const useCategories = () => useStore((state) => state.categories)
