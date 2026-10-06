import axios from 'axios'
import { useAuthStore } from '../features/auth/auth.store'
import { translate } from '../i18n/useT'
import { useLangStore } from '../i18n/lang.store'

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
    const message = error.response?.data?.error || translate(useLangStore.getState().lang, 'error.network')
    return Promise.reject(new Error(message))
  }
)

export default api
