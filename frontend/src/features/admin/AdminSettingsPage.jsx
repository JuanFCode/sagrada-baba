import { useState } from 'react'
import { useAsync } from '../../lib/useAsync'
import { formatDateTime } from '../../lib/format'
import Button from '../../components/ui/Button'
import TextField from '../../components/ui/TextField'
import StatusMessage from '../../components/ui/StatusMessage'
import { getSettings, listSubscribers, updateSettings } from '../store/store.api'
import { useStore } from '../store/store.store'
import AdminLayout from './AdminLayout'
import { useNotice } from './useNotice'
import { GalleryUploader, ImageUploader } from './ImageUploader'

function SettingsForm({ initial }) {
  const setStoreSettings = useStore((state) => state.setSettings)
  const [values, setValues] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [notice, notify] = useNotice()

  const handleChange = (event) => setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }))

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    try {
      const saved = await updateSettings(values)
      setValues(saved)
      setStoreSettings(saved)
      notify('Ajustes guardados')
    } catch (err) {
      notify(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-2xl">
      <TextField
        label="Anuncio superior"
        name="announcement"
        hint="Barra de color arriba de toda la tienda. Vacío = oculta."
        value={values.announcement}
        onChange={handleChange}
      />
      <TextField
        label="Anuncio superior (English)"
        name="announcementEn"
        hint="Se muestra cuando el visitante elige EN. Vacío = se usa el español."
        value={values.announcementEn ?? ''}
        onChange={handleChange}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <TextField
          label="WhatsApp del negocio"
          name="whatsappNumber"
          required
          hint="Con indicativo: 573001234567"
          value={values.whatsappNumber}
          onChange={handleChange}
        />
        <TextField
          label="Costo de domicilio"
          name="shippingFee"
          type="number"
          min="0"
          hint="0 = se acuerda por WhatsApp."
          value={values.shippingFee}
          onChange={handleChange}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <TextField label="Instagram" name="instagramUrl" type="url" placeholder="https://instagram.com/…" value={values.instagramUrl} onChange={handleChange} />
        <TextField label="TikTok" name="tiktokUrl" type="url" placeholder="https://tiktok.com/@…" value={values.tiktokUrl} onChange={handleChange} />
      </div>
      <div className="flex flex-col gap-2">
        <ImageUploader
          label="Personaje del inicio (PNG con fondo transparente)"
          value={values.heroCharacterImage}
          onChange={(heroCharacterImage) => setValues((prev) => ({ ...prev, heroCharacterImage }))}
        />
        <span className="font-mono text-[11px] text-bruma">
          Reemplaza al astronauta del banner principal y recibe las mismas animaciones. Vacío = astronauta por defecto.
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <GalleryUploader
          label="La tripulación (personajes frente al logo)"
          max={3}
          value={values.crewImages ?? []}
          onChange={(crewImages) => setValues((prev) => ({ ...prev, crewImages }))}
        />
        <span className="font-mono text-[11px] text-bruma">
          PNG con fondo transparente, de cuerpo entero. La sección aparece en el inicio cuando hay al menos uno.
        </span>
      </div>
      {notice && <p className={`font-mono text-sm ${notice.type === 'error' ? 'text-brasa' : 'text-resina'}`}>{notice.text}</p>}
      <div>
        <Button type="submit" disabled={saving}>
          {saving ? 'GUARDANDO…' : 'GUARDAR AJUSTES'}
        </Button>
      </div>
    </form>
  )
}

function downloadCsv(subscribers) {
  const rows = [['email', 'fecha'], ...subscribers.map((s) => [s.email, s.createdAt])]
  const blob = new Blob([rows.map((row) => row.join(',')).join('\n')], { type: 'text/csv' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'suscriptores-sagrada-baba.csv'
  link.click()
  URL.revokeObjectURL(link.href)
}

export default function AdminSettingsPage() {
  const settings = useAsync(getSettings)
  const subscribers = useAsync(listSubscribers)

  return (
    <AdminLayout title="Ajustes">
      <StatusMessage loading={settings.loading} error={settings.error} onRetry={settings.reload} />
      {settings.data && <SettingsForm initial={settings.data} />}

      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
          <h2 className="font-impact text-3xl tracking-wide text-paper">
            NEWSLETTER {subscribers.data && <span className="text-bruma">({subscribers.data.length})</span>}
          </h2>
          {subscribers.data?.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => downloadCsv(subscribers.data)}>
              DESCARGAR CSV
            </Button>
          )}
        </div>
        <StatusMessage loading={subscribers.loading} error={subscribers.error} onRetry={subscribers.reload} />
        {subscribers.data?.length === 0 && <p className="text-bruma">Aún no hay suscriptores.</p>}
        <ul className="divide-y divide-paper/10 border border-paper/10 max-h-96 overflow-y-auto">
          {subscribers.data?.map((s) => (
            <li key={s.email} className="flex justify-between gap-4 px-4 py-2 text-sm">
              <span className="text-paper">{s.email}</span>
              <span className="font-mono text-xs text-bruma">{formatDateTime(s.createdAt)}</span>
            </li>
          ))}
        </ul>
      </section>
    </AdminLayout>
  )
}
