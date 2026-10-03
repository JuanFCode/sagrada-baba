import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from './auth.store'

// Solo deja pasar a administradores. El backend vuelve a verificarlo en cada
// request; esto es solo para no mostrar la UI a quien no corresponde.
export default function RequireAdmin({ children }) {
  const location = useLocation()
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (!user?.isAdmin) return <Navigate to="/" replace />
  return children
}
