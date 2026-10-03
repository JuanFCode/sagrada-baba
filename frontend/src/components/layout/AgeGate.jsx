import { useState } from 'react'
import Button from '../ui/Button'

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

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-void/95 backdrop-blur-md px-6">
      <div role="dialog" aria-modal="true" aria-labelledby="age-title" className="max-w-md w-full border border-paper/10 bg-ritual p-8 text-center">
        <p className="font-display text-2xl text-paper">
          SAGRADA <span className="text-brasa">BABA</span>
        </p>
        {denied ? (
          <p className="mt-6 text-bruma">Lo sentimos, este sitio es solo para mayores de 18 años.</p>
        ) : (
          <>
            <h2 id="age-title" className="mt-6 font-impact tracking-widest text-xl text-paper">
              ¿ERES MAYOR DE 18 AÑOS?
            </h2>
            <p className="mt-3 text-sm text-bruma">Este sitio contiene productos de nicotina y vapeo para adultos.</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => setDenied(true)}>
                NO
              </Button>
              <Button onClick={confirm}>SÍ, SOY MAYOR</Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
