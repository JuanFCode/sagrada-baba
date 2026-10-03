import { useState } from 'react'
import Wordmark from '../brand/Wordmark'
import Astronaut from '../brand/Astronaut'

const STORAGE_KEY = 'sagrada-baba-age-ok'

function wasConfirmed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

// Venta de vapes y productos de nicotina solo a mayores de 18 (Ley 2354 de 2024).
// Se pregunta una vez por navegador; el checkout vuelve a pedir confirmación.
export default function AgeGate() {
  const [confirmed, setConfirmed] = useState(wasConfirmed)
  const [denied, setDenied] = useState(false)

  if (confirmed) return null

  function confirm() {
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Navegación privada: se vuelve a preguntar la próxima vez.
    }
    setConfirmed(true)
  }

  const pill = 'rounded-full px-6 py-3 font-heavy font-black uppercase transition-colors'

  return (
    <div className="bg-stars fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 backdrop-blur-md px-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-title"
        className="max-w-md w-full rounded-3xl border border-white/15 bg-white/5 p-8 text-center backdrop-blur-xl"
      >
        <Astronaut className="mx-auto -mt-32 h-44 w-auto" />
        <Wordmark tagline className="mx-auto mt-4 w-full max-w-xs h-auto text-white/80" />
        {denied ? (
          <p className="mt-6 font-heavy text-white/70">Lo sentimos, este sitio es solo para mayores de 18 años.</p>
        ) : (
          <>
            <h2 id="age-title" className="mt-6 font-heavy font-black italic uppercase text-2xl text-white">
              ¿Eres mayor de 18 años?
            </h2>
            <p className="mt-2 font-heavy text-sm text-white/60">Este sitio contiene productos de nicotina y vapeo para adultos.</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button onClick={() => setDenied(true)} className={`${pill} border-2 border-white/40 text-white hover:border-white`}>
                No
              </button>
              <button onClick={confirm} className={`${pill} bg-lime text-ink hover:bg-white`}>
                Sí, soy mayor
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
