import { useState } from 'react'
import PageLayout from '../../components/layout/PageLayout'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import { trackOrder } from './orders.api'
import OrderDetails from './OrderDetails'
import { useT } from '../../i18n/useT'

export default function TrackOrderPage() {
  const [values, setValues] = useState({ number: '', phone: '' })
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { t } = useT()

  function handleChange(event) {
    setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setOrder(null)
    setLoading(true)
    try {
      setOrder(await trackOrder(values.number.replace(/\D/g, ''), values.phone))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageLayout eyebrow={t('track.eyebrow')} title={t('track.title')} width="md">
      <form onSubmit={handleSubmit} className="grid sm:grid-cols-[1fr_1fr_auto] gap-4 items-end mb-10">
        <TextField label={t('track.number')} name="number" inputMode="numeric" placeholder="1001" required value={values.number} onChange={handleChange} />
        <TextField label={t('track.phone')} name="phone" type="tel" placeholder="300 123 4567" required value={values.phone} onChange={handleChange} />
        <Button type="submit" disabled={loading}>
          {loading ? t('track.searching') : t('track.search')}
        </Button>
      </form>

      {error && <p className="text-brasa text-sm font-mono mb-6">{error}</p>}
      {order && <OrderDetails order={order} />}
    </PageLayout>
  )
}
