import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Cada página nueva abre arriba. Sin esto, al pasar del inicio (scrolleado) a una
// categoría o producto, la página nueva quedaba a media altura y parecía "saltar".
// Atrás/adelante (POP) deja que el navegador recupere la posición anterior, y los
// enlaces con #ancla los maneja la página de destino.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    if (navigationType === 'POP' || hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash, navigationType])

  return null
}
