import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice } from '../../lib/format'
import PageLayout from '../../components/layout/PageLayout'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import { useAuthStore } from '../auth/auth.store'
import { selectSubtotal, useCartStore } from '../cart/cart.store'
import { listProducts } from '../catalog/products.api'
import { createOrder } from './orders.api'
import { PAYMENT_METHODS } from './order-labels'
import { useSettings } from '../store/store.store'
import { useT } from '../../i18n/useT'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const { items, sync, clear } = useCartStore()
  const subtotal = useCartStore(selectSubtotal)
  const { shippingFee } = useSettings()
  const { t, tx } = useT()

  const [values, setValues] = useState({
    customerName: user?.name ?? '',
    phone: user?.phone ?? '',
    email: user?.email ?? '',
    address: '',
    neighborhood: '',
    city: '',
    notes: '',
    paymentMethod: 'CASH_ON_DELIVERY',
    ageConfirmed: false,
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Precios y stock actualizados antes de confirmar (el carrito puede tener días).
  useEffect(() => {
    listProducts().then(sync).catch(() => {})
  }, [sync])

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const order = await createOrder({
        ...values,
        items: items.map(({ slug, quantity }) => ({ slug, quantity })),
      })
      clear()
      navigate('/pedido/confirmado', { replace: true, state: { order } })
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <PageLayout eyebrow={t('checkout.eyebrow')} title={t('checkout.empty')} width="md">
        <Link to="/catalogo" className="font-impact tracking-widest text-sm text-resina hover:text-paper">
          {t('checkout.back')}
        </Link>
      </PageLayout>
    )
  }

  return (
    <PageLayout eyebrow={t('checkout.eyebrow')} title={t('checkout.title')} width="xl">
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
        <div className="flex flex-col gap-8">
          <fieldset className="flex flex-col gap-5">
            <legend className="font-impact tracking-widest text-bruma mb-4">{t('checkout.step1')}</legend>
            <TextField label={t('checkout.name')} name="customerName" autoComplete="name" required value={values.customerName} onChange={handleChange} />
            <div className="grid sm:grid-cols-2 gap-5">
              <TextField label={t('checkout.phone')} name="phone" type="tel" autoComplete="tel" required placeholder="300 123 4567" value={values.phone} onChange={handleChange} />
              <TextField label={t('checkout.email')} name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} />
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-5">
            <legend className="font-impact tracking-widest text-bruma mb-4">{t('checkout.step2')}</legend>
            <TextField label={t('checkout.address')} name="address" autoComplete="street-address" required placeholder={t('checkout.addressPh')} value={values.address} onChange={handleChange} />
            <div className="grid sm:grid-cols-2 gap-5">
              <TextField label={t('checkout.neighborhood')} name="neighborhood" value={values.neighborhood} onChange={handleChange} />
              <TextField label={t('checkout.city')} name="city" autoComplete="address-level2" required value={values.city} onChange={handleChange} />
            </div>
            <TextField label={t('checkout.notes')} name="notes" as="textarea" rows={2} placeholder={t('checkout.notesPh')} value={values.notes} onChange={handleChange} />
          </fieldset>

          <fieldset>
            <legend className="font-impact tracking-widest text-bruma mb-4">{t('checkout.step3')}</legend>
            <div className="grid sm:grid-cols-2 gap-3">
              {Object.keys(PAYMENT_METHODS).map((value) => (
                <label
                  key={value}
                  className={`flex items-center gap-3 border px-4 py-3 cursor-pointer transition-colors ${
                    values.paymentMethod === value ? 'border-glow text-paper' : 'border-paper/20 text-bruma hover:border-paper/40'
                  }`}
                >
                  <input type="radio" name="paymentMethod" value={value} checked={values.paymentMethod === value} onChange={handleChange} className="accent-glow" />
                  {t(`payment.${value}`)}
                </label>
              ))}
            </div>
            {values.paymentMethod === 'BANK_TRANSFER' && (
              <p className="mt-3 font-mono text-xs text-bruma">{t('checkout.transferNote')}</p>
            )}
          </fieldset>
        </div>

        <aside className="rounded-3xl border border-paper/10 bg-ritual/40 p-6 flex flex-col gap-4 lg:sticky lg:top-28">
          <h2 className="font-impact tracking-widest text-paper">{t('checkout.summary')}</h2>
          <ul className="divide-y divide-paper/10 text-sm">
            {items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-3 py-2">
                <span className="text-paper">
                  <span className="font-mono text-bruma">{item.quantity} ×</span> {tx(item, 'name')}
                </span>
                <span className="font-mono whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-paper/10 pt-3 font-mono text-sm space-y-1">
            <div className="flex justify-between">
              <span className="text-bruma">{t('order.subtotal')}</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-bruma">{t('order.shipping')}</span>
              <span>{shippingFee > 0 ? formatPrice(shippingFee) : t('checkout.shippingTbd')}</span>
            </div>
            {shippingFee > 0 && (
              <div className="flex justify-between text-base pt-1">
                <span>{t('order.total')}</span>
                <span className="text-brasa">{formatPrice(subtotal + shippingFee)}</span>
              </div>
            )}
          </div>

          <label className="flex items-start gap-3 text-sm text-bruma cursor-pointer">
            <input type="checkbox" name="ageConfirmed" required checked={values.ageConfirmed} onChange={handleChange} className="mt-1 accent-glow" />
            {t('checkout.age')}
          </label>

          {error && <p className="text-brasa text-sm font-mono">{error}</p>}

          <Button type="submit" disabled={submitting}>
            {submitting ? t('checkout.sending') : t('checkout.submit')}
          </Button>
          <p className="font-mono text-[11px] text-bruma">
            {t('checkout.footnote')}
          </p>
        </aside>
      </form>
    </PageLayout>
  )
}
