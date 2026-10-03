import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from './auth.store'

// Exige sesión (y rol admin si adminOnly). El backend vuelve a verificarlo en
// cada request; esto es solo para no mostrar la UI a quien no corresponde.
export default function RequireAuth({ adminOnly = false, children }) {
  const location = useLocation()
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (adminOnly && !user?.isAdmin) return <Navigate to="/" replace />
  return children
}
