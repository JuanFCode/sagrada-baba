import { useCallback } from 'react'
import { MESSAGES } from './messages'
import { useLangStore } from './lang.store'

// Traduce una clave del diccionario: t('cart.title'), t('catalog.results', { count: 3 }).
// Si la clave no existe en inglés usa el español, y si tampoco, muestra la clave.
export function translate(lang, key, vars) {
  const text = MESSAGES[lang]?.[key] ?? MESSAGES.es[key] ?? key
  if (typeof text === 'function') return text(vars ?? {})
  return vars ? text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '') : text
}

// Campo de contenido de la base (producto, categoría, banner…) en el idioma actual:
// en inglés usa `${field}En` si existe; si no, el español.
export function localize(lang, item, field) {
  if (!item) return undefined
  const english = item[`${field}En`]
  return lang === 'en' && english ? english : item[field]
}

export function useT() {
  const lang = useLangStore((state) => state.lang)
  const t = useCallback((key, vars) => translate(lang, key, vars), [lang])
  const tx = useCallback((item, field) => localize(lang, item, field), [lang])
  return { t, tx, lang }
}
