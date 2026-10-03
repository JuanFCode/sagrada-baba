import Button from '../../components/ui/Button'
import { useCartStore } from './cart.store'

export default function AddToCartButton({ product, quantity = 1, size, className = '' }) {
  const add = useCartStore((state) => state.add)
  const soldOut = product.stock === 0

  function handleClick() {
    add(product, quantity)
  }

  return (
    <Button size={size} disabled={soldOut} onClick={handleClick} className={className}>
      {soldOut ? 'AGOTADO' : 'AGREGAR AL CARRITO'}
    </Button>
  )
}
