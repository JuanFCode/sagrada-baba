import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'

// Monta el Canvas WebGL solo cuando la sección entra en el viewport, y lo
// desmonta al salir, para no mantener más de un contexto 3D activo a la vez.
export default function LazyCanvas({ children, canvasProps, className = '', fallback = null }) {
  const containerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (prefersReducedMotion.current) return

    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={className}>
      {isVisible && !prefersReducedMotion.current ? (
        <Suspense fallback={fallback}>
          <Canvas dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} {...canvasProps}>
            {children}
          </Canvas>
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  )
}
