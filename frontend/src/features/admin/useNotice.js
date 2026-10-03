import { useCallback, useEffect, useRef, useState } from 'react'

// Mensaje temporal de éxito/error para las pantallas del panel.
export function useNotice(duration = 5000) {
  const [notice, setNotice] = useState(null)
  const timer = useRef(null)

  const notify = useCallback(
    (text, type = 'ok') => {
      clearTimeout(timer.current)
      setNotice({ text, type })
      timer.current = setTimeout(() => setNotice(null), duration)
    },
    [duration]
  )

  useEffect(() => () => clearTimeout(timer.current), [])

  return [notice, notify]
}
