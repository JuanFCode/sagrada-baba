import Reveal from '../../components/ui/Reveal'
import ProductCard from './ProductCard'

// Las tarjetas entran con zoom escalonado por fila al hacer scroll.
export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-10 md:gap-y-14">
      {products.map((product, i) => (
        <Reveal key={product.slug} variant="zoom" delay={(i % 3) * 110}>
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  )
}
