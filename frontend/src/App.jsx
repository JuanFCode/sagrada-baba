import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './features/home/HomePage'
import RequireAuth from './features/auth/RequireAuth'
import { useSessionSync } from './features/auth/useSessionSync'
import CartDrawer from './features/cart/CartDrawer'
import AgeGate from './components/layout/AgeGate'
import WhatsAppButton from './components/layout/WhatsAppButton'
import ScrollToTop from './components/layout/ScrollToTop'
import { useStore } from './features/store/store.store'
import { useLangStore } from './i18n/lang.store'

// Páginas secundarias se descargan solo al visitarlas.
const ProductDetailPage = lazy(() => import('./features/catalog/ProductDetailPage'))
const CategoryPage = lazy(() => import('./features/catalog/CategoryPage'))
const CatalogPage = lazy(() => import('./features/catalog/CatalogPage'))
const InfoPage = lazy(() => import('./features/info/InfoPage'))
const LoginPage = lazy(() => import('./features/auth/LoginPage'))
const RegisterPage = lazy(() => import('./features/auth/RegisterPage'))
const CheckoutPage = lazy(() => import('./features/orders/CheckoutPage'))
const OrderConfirmationPage = lazy(() => import('./features/orders/OrderConfirmationPage'))
const TrackOrderPage = lazy(() => import('./features/orders/TrackOrderPage'))
const MyOrdersPage = lazy(() => import('./features/orders/MyOrdersPage'))
const AdminDashboardPage = lazy(() => import('./features/admin/AdminDashboardPage'))
const AdminOrdersPage = lazy(() => import('./features/admin/AdminOrdersPage'))
const AdminProductsPage = lazy(() => import('./features/admin/AdminProductsPage'))
const AdminCategoriesPage = lazy(() => import('./features/admin/AdminCategoriesPage'))
const AdminBannersPage = lazy(() => import('./features/admin/AdminBannersPage'))
const AdminSettingsPage = lazy(() => import('./features/admin/AdminSettingsPage'))

const asUser = (page) => <RequireAuth>{page}</RequireAuth>
const asAdmin = (page) => <RequireAuth adminOnly>{page}</RequireAuth>

export default function App() {
  useSessionSync()
  const loadStore = useStore((state) => state.load)

  useEffect(() => {
    loadStore()
  }, [loadStore])

  // Idioma del documento (lectores de pantalla, traductores del navegador).
  const lang = useLangStore((state) => state.lang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-void" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/producto/:slug" element={<ProductDetailPage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/categoria/:slug" element={<CategoryPage />} />
          <Route path="/info" element={<InfoPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pedido/confirmado" element={<OrderConfirmationPage />} />
          <Route path="/seguimiento" element={<TrackOrderPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route path="/mis-pedidos" element={asUser(<MyOrdersPage />)} />
          <Route path="/admin" element={asAdmin(<AdminDashboardPage />)} />
          <Route path="/admin/pedidos" element={asAdmin(<AdminOrdersPage />)} />
          <Route path="/admin/productos" element={asAdmin(<AdminProductsPage />)} />
          <Route path="/admin/categorias" element={asAdmin(<AdminCategoriesPage />)} />
          <Route path="/admin/banners" element={asAdmin(<AdminBannersPage />)} />
          <Route path="/admin/ajustes" element={asAdmin(<AdminSettingsPage />)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <CartDrawer />
      <WhatsAppButton />
      <AgeGate />
    </>
  )
}
