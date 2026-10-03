import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './features/home/HomePage'
import RequireAdmin from './features/auth/RequireAdmin'
import { useSessionSync } from './features/auth/useSessionSync'

// Páginas secundarias se descargan solo al visitarlas.
const ProductDetailPage = lazy(() => import('./features/catalog/ProductDetailPage'))
const LoginPage = lazy(() => import('./features/auth/LoginPage'))
const RegisterPage = lazy(() => import('./features/auth/RegisterPage'))
const AdminPage = lazy(() => import('./features/admin/AdminPage'))

export default function App() {
  useSessionSync()

  return (
    <Suspense fallback={<div className="min-h-screen bg-void" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/producto/:slug" element={<ProductDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminPage />
            </RequireAdmin>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
