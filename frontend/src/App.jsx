import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './features/home/HomePage'
import RequireAuth from './features/auth/RequireAuth'
import { useSessionSync } from './features/auth/useSessionSync'
import CartDrawer from './features/cart/CartDrawer'
import AgeGate from './components/layout/AgeGate'
import WhatsAppButton from './components/layout/WhatsAppButton'

// Páginas secundarias se descargan solo al visitarlas.
const ProductDetailPage = lazy(() => import('./features/catalog/ProductDetailPage'))
const LoginPage = lazy(() => import('./features/auth/LoginPage'))
const RegisterPage = lazy(() => import('./features/auth/RegisterPage'))
const CheckoutPage = lazy(() => import('./features/orders/CheckoutPage'))
const OrderConfirmationPage = lazy(() => import('./features/orders/OrderConfirmationPage'))
const TrackOrderPage = lazy(() => import('./features/orders/TrackOrderPage'))
const MyOrdersPage = lazy(() => import('./features/orders/MyOrdersPage'))
const AdminDashboardPage = lazy(() => import('./features/admin/AdminDashboardPage'))
const AdminOrdersPage = lazy(() => import('./features/admin/AdminOrdersPage'))
const AdminProductsPage = lazy(() => import('./features/admin/AdminProductsPage'))

const asUser = (page) => <RequireAuth>{page}</RequireAuth>
const asAdmin = (page) => <RequireAuth adminOnly>{page}</RequireAuth>

export default function App() {
  useSessionSync()

  return (
    <>
      <Suspense fallback={<div className="min-h-screen bg-void" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/producto/:slug" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pedido/confirmado" element={<OrderConfirmationPage />} />
          <Route path="/seguimiento" element={<TrackOrderPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route path="/mis-pedidos" element={asUser(<MyOrdersPage />)} />
          <Route path="/admin" element={asAdmin(<AdminDashboardPage />)} />
          <Route path="/admin/pedidos" element={asAdmin(<AdminOrdersPage />)} />
          <Route path="/admin/productos" element={asAdmin(<AdminProductsPage />)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <CartDrawer />
      <WhatsAppButton />
      <AgeGate />
    </>
  )
}
