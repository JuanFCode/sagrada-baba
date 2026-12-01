import { useEffect, useMemo, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { useCategories, useStore } from '../store/store.store'
import { listBanners } from '../store/store.api'
import { listProducts } from '../catalog/products.api'
import HeroCarousel from './HeroCarousel'
import LineupSection from './LineupSection'
import BrandMarquee from './BrandMarquee'
import WhatsAppBand from './WhatsAppBand'
import ZodiacSection from './ZodiacSection'
import CrewSection from './CrewSection'
import GreatestHits from './GreatestHits'
import NewsletterBand from './NewsletterBand'

// Inicio: hero → línea → horóscopo → éxitos → marcas → pasos → newsletter (claro/oscuro alternados).
export default function HomePage() {
  const { hash, key } = useLocation()
  const categories = useCategories()
  const storeLoaded = useStore((state) => state.loaded)
  const { data: banners } = useAsync(listBanners)
  const { data: products, loading: productsLoading } = useAsync(listProducts)
  const scrolledFor = useRef(null)

  const brands = useMemo(
    () => [...new Set((products ?? []).map((p) => p.brand).filter(Boolean))],
    [products]
  )

  // Permite enlazar a /#exitos desde el menú. Las secciones ya ocupan su lugar mientras
  // cargan (esqueletos), así que se baja enseguida y una sola vez por navegación: antes
  // esperaba a los productos y, con la API dormida, la página saltaba sola ~50 s después.
  useEffect(() => {
    if (!hash || scrolledFor.current === key) return
    const target = document.querySelector(hash)
    if (!target) return
    scrolledFor.current = key
    target.scrollIntoView({ behavior: 'smooth' })
  }, [hash, key])

  return (
    <>
      <Header overlay />
      <main className="font-heavy">
        <HeroCarousel banners={banners ?? []} />
        <CrewSection />
        <LineupSection categories={categories} loaded={storeLoaded} />
        <ZodiacSection products={products ?? []} categories={categories} loading={productsLoading} />
        <GreatestHits products={products ?? []} categories={categories} loading={productsLoading} />
        <BrandMarquee brands={brands} />
        <WhatsAppBand />
        <NewsletterBand />
      </main>
      <Footer />
    </>
  )
}
