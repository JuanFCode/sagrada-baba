import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { useCategories } from '../store/store.store'
import { listBanners } from '../store/store.api'
import { listProducts } from '../catalog/products.api'
import HeroCarousel from './HeroCarousel'
import LineupSection from './LineupSection'
import BrandMarquee from './BrandMarquee'
import WhatsAppBand from './WhatsAppBand'
import GreatestHits from './GreatestHits'
import NewsletterBand from './NewsletterBand'

// Inicio con la estructura del referente: hero → línea → marcas → pasos → éxitos → newsletter.
export default function HomePage() {
  const { hash } = useLocation()
  const categories = useCategories()
  const { data: banners } = useAsync(listBanners)
  const { data: products } = useAsync(listProducts)

  const brands = useMemo(
    () => [...new Set((products ?? []).map((p) => p.brand).filter(Boolean))],
    [products]
  )

  // Permite enlazar a /#exitos desde el menú.
  useEffect(() => {
    if (hash && products) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [hash, products])

  return (
    <>
      <Header overlay />
      <main className="font-heavy">
        <HeroCarousel banners={banners ?? []} />
        <LineupSection categories={categories} />
        <BrandMarquee brands={brands} />
        <WhatsAppBand />
        <GreatestHits products={products ?? []} categories={categories} />
        <NewsletterBand />
      </main>
      <Footer />
    </>
  )
}
