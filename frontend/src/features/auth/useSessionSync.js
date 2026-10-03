import { useEffect } from 'react'
import { useAuthStore } from './auth.store'
import { fetchMe } from './auth.api'

// Al cargar la app, revalida la sesión guardada contra el backend para que
// cambios como perder el rol de admin se reflejen sin volver a iniciar sesión.
// Si el token ya no sirve, el interceptor de lib/api.js cierra la sesión.
export function useSessionSync() {
  const token = useAuthStore((state) => state.token)
  const setUser = useAuthStore((state) => state.setUser)

  useEffect(() => {
    if (!token) return
    fetchMe().then(setUser).catch(() => {})
  }, [token, setUser])
}
