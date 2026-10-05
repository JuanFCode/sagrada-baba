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

export default function CheckoutPage() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const { items, sync, clear } = useCartStore()
  const subtotal = useCartStore(selectSubtotal)
  const { shippingFee } = useSettings()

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
      <PageLayout eyebrow="CHECKOUT" title="Tu carrito está vacío" width="md">
        <Link to="/catalogo" className="font-impact tracking-widest text-sm text-resina hover:text-paper">
          ← VER CATÁLOGO
        </Link>
      </PageLayout>
    )
  }

  return (
    <PageLayout eyebrow="CHECKOUT" title="Finalizar pedido" width="xl">
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
        <div className="flex flex-col gap-8">
          <fieldset className="flex flex-col gap-5">
            <legend className="font-impact tracking-widest text-bruma mb-4">1. TUS DATOS</legend>
            <TextField label="Nombre completo" name="customerName" autoComplete="name" required value={values.customerName} onChange={handleChange} />
            <div className="grid sm:grid-cols-2 gap-5">
              <TextField label="Celular / WhatsApp" name="phone" type="tel" autoComplete="tel" required placeholder="300 123 4567" value={values.phone} onChange={handleChange} />
              <TextField label="Correo (opcional)" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} />
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-5">
            <legend className="font-impact tracking-widest text-bruma mb-4">2. ENTREGA</legend>
            <TextField label="Dirección" name="address" autoComplete="street-address" required placeholder="Calle 00 # 00-00, apto 000" value={values.address} onChange={handleChange} />
            <div className="grid sm:grid-cols-2 gap-5">
              <TextField label="Barrio (opcional)" name="neighborhood" value={values.neighborhood} onChange={handleChange} />
              <TextField label="Ciudad" name="city" autoComplete="address-level2" required value={values.city} onChange={handleChange} />
            </div>
            <TextField label="Notas (opcional)" name="notes" as="textarea" rows={2} placeholder="Indicaciones para el domiciliario, horario preferido…" value={values.notes} onChange={handleChange} />
          </fieldset>

          <fieldset>
            <legend className="font-impact tracking-widest text-bruma mb-4">3. PAGO</legend>
            <div className="grid sm:grid-cols-2 gap-3">
              {Object.entries(PAYMENT_METHODS).map(([value, label]) => (
                <label
                  key={value}
                  className={`flex items-center gap-3 border px-4 py-3 cursor-pointer transition-colors ${
                    values.paymentMethod === value ? 'border-glow text-paper' : 'border-paper/20 text-bruma hover:border-paper/40'
                  }`}
                >
                  <input type="radio" name="paymentMethod" value={value} checked={values.paymentMethod === value} onChange={handleChange} className="accent-glow" />
                  {label}
                </label>
              ))}
            </div>
            {values.paymentMethod === 'BANK_TRANSFER' && (
              <p className="mt-3 font-mono text-xs text-bruma">Te enviaremos los datos de la cuenta por WhatsApp al confirmar.</p>
            )}
          </fieldset>
        </div>

        <aside className="rounded-3xl border border-paper/10 bg-ritual/40 p-6 flex flex-col gap-4 lg:sticky lg:top-28">
          <h2 className="font-impact tracking-widest text-paper">RESUMEN</h2>
          <ul className="divide-y divide-paper/10 text-sm">
            {items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-3 py-2">
                <span className="text-paper">
                  <span className="font-mono text-bruma">{item.quantity} ×</span> {item.name}
                </span>
                <span className="font-mono whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-paper/10 pt-3 font-mono text-sm space-y-1">
            <div className="flex justify-between">
              <span className="text-bruma">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-bruma">Domicilio</span>
              <span>{shippingFee > 0 ? formatPrice(shippingFee) : 'Se confirma por WhatsApp'}</span>
            </div>
            {shippingFee > 0 && (
              <div className="flex justify-between text-base pt-1">
                <span>Total</span>
                <span className="text-brasa">{formatPrice(subtotal + shippingFee)}</span>
              </div>
            )}
          </div>

          <label className="flex items-start gap-3 text-sm text-bruma cursor-pointer">
            <input type="checkbox" name="ageConfirmed" required checked={values.ageConfirmed} onChange={handleChange} className="mt-1 accent-glow" />
            Confirmo que soy mayor de 18 años.
          </label>

          {error && <p className="text-brasa text-sm font-mono">{error}</p>}

          <Button type="submit" disabled={submitting}>
            {submitting ? 'ENVIANDO…' : 'CONFIRMAR PEDIDO'}
          </Button>
          <p className="font-mono text-[11px] text-bruma">
            Al confirmar, guardamos tu pedido y te llevamos a WhatsApp para coordinar la entrega.
          </p>
        </aside>
      </form>
    </PageLayout>
  )
}
