import Button from '../../components/ui/Button'
import { useCartStore } from './cart.store'
import { useT } from '../../i18n/useT'

export default function AddToCartButton({ product, quantity = 1, size, className = '' }) {
  const add = useCartStore((state) => state.add)
  const soldOut = product.stock === 0
  const { t } = useT()

  function handleClick() {
    add(product, quantity)
  }

  return (
    <Button size={size} disabled={soldOut} onClick={handleClick} className={className}>
      {soldOut ? t('cart.soldOut') : t('cart.add')}
    </Button>
  )
}
