import { useCallback, useEffect, useState } from 'react'

// Ejecuta una función async y expone { data, error, loading, reload }.
// Se re-ejecuta cuando cambian `deps`; ignora respuestas de llamadas obsoletas.
export function useAsync(fn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true })
  const [version, setVersion] = useState(0)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(fn, deps)

  useEffect(() => {
    let active = true
    setState((prev) => ({ ...prev, error: null, loading: true }))
    run()
      .then((data) => active && setState({ data, error: null, loading: false }))
      .catch((error) => active && setState({ data: null, error, loading: false }))
    return () => {
      active = false
    }
  }, [run, version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])

  return { ...state, reload }
}
