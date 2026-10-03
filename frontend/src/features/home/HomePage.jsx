import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useAsync } from '../../lib/useAsync'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { useCategories } from '../store/store.store'
import { listBanners } from '../store/store.api'
import Catalog from '../catalog/Catalog'
import ProductGrid from '../catalog/ProductGrid'
import { listProducts } from '../catalog/products.api'
import HeroCarousel from './HeroCarousel'
import CategoryShowcase from './CategoryShowcase'
import Benefits from './Benefits'
import SectionTitle from './SectionTitle'

const loadFeatured = () => listProducts({ featured: true })

export default function HomePage() {
  const { hash } = useLocation()
  const categories = useCategories()
  const { data: banners } = useAsync(listBanners)
  const { data: featured } = useAsync(loadFeatured)

  // Permite enlazar a /#catalogo desde otras páginas.
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
  }, [hash])

  return (
    <>
      <Header />
      <main className="bg-void">
        <HeroCarousel banners={banners ?? []} />
        <Benefits />

        {featured?.length > 0 && (
          <section className="px-5 md:px-10 py-24">
            <div className="max-w-7xl mx-auto">
              <SectionTitle eyebrow="LOS MÁS BUSCADOS" title="DESTACADOS" />
              <ProductGrid products={featured} />
            </div>
          </section>
        )}

        <CategoryShowcase categories={categories} />
        <Catalog />
      </main>
      <Footer />
    </>
  )
}
