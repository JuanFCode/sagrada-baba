import { Suspense, useEffect, useRef, useState } from 'react'

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Monta `children` solo mientras el contenedor está en pantalla y el usuario
// no pidió reducir animaciones. Pensado para escenas WebGL: evita mantener
// contextos 3D activos fuera de vista. Combínalo con React.lazy para que
// three.js tampoco se descargue hasta que haga falta.
export default function LazyMount({ children, className = '', fallback = null }) {
  const containerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = containerRef.current
    if (prefersReducedMotion || !node) return

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={className}>
      {isVisible ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  )
}
