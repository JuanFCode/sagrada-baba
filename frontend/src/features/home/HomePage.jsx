import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Catalog from '../catalog/Catalog'
import Hero from './Hero'

export default function HomePage() {
  const { hash } = useLocation()

  // Permite enlazar a /#catalogo desde otras páginas.
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
  }, [hash])

  return (
    <>
      <Navbar />
      <Hero />
      <Catalog />
    </>
  )
}
