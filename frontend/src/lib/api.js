import axios from 'axios'
import { useAuthStore } from '../features/auth/auth.store'

// En desarrollo '/api' pasa por el proxy de Vite (vite.config.js).
// En producción define VITE_API_URL, ej: https://sagrada-baba-api.onrender.com/api
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 70_000, // Render gratis tarda ~1 min en despertar
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && useAuthStore.getState().token) {
      useAuthStore.getState().logout()
    }
    const message = error.response?.data?.error || 'No se pudo conectar con el servidor.'
    return Promise.reject(new Error(message))
  }
)

export default api
