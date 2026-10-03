import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import Catalog from './Catalog'

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-void">
        <Catalog />
      </main>
      <Footer />
    </>
  )
}
