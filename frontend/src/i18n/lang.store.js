import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const LANGS = ['es', 'en']

// Idioma elegido por el visitante (se recuerda en el navegador). Por defecto español.
export const useLangStore = create(
  persist(
    (set) => ({
      lang: 'es',
      setLang: (lang) => set({ lang: LANGS.includes(lang) ? lang : 'es' }),
    }),
    { name: 'sagrada-baba-lang' }
  )
)
