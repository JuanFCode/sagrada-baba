import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from './auth.store'

// Estado + envío compartido por login y registro. `submit` debe devolver { token, user }.
// Tras autenticarse vuelve a la página que pidió el login (ej. /admin) o al inicio.
export function useAuthForm(initialValues, submit) {
  const navigate = useNavigate()
  const location = useLocation()
  const setSession = useAuthStore((state) => state.setSession)

  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(event) {
    setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token, user } = await submit(values)
      setSession(token, user)
      navigate(location.state?.from || '/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { values, error, loading, handleChange, handleSubmit }
}
