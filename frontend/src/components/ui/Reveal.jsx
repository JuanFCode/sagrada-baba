import { useEffect, useRef, useState } from 'react'

// Aparece la primera vez que entra en pantalla. `delay` en ms para escalonar.
// `variant`: up (sube, por defecto) | zoom | left | right | blur | spin (ver .reveal en index.css).
export default function Reveal({ as: Component = 'div', delay = 0, variant = 'up', className = '', children, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Component
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      data-variant={variant === 'up' ? undefined : variant}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Component>
  )
}
