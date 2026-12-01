import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import ScrollBaba from '../../components/brand/ScrollBaba'
import Catalog from './Catalog'

export default function CatalogPage() {
  return (
    <>
      <ScrollBaba />
      <Header overlay />
      <main className="min-h-screen bg-black">
        <Catalog />
      </main>
      <Footer />
    </>
  )
}
