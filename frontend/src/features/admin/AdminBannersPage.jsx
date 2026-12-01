import { useState } from 'react'
import { useAsync } from '../../lib/useAsync'
import { imageUrl } from '../../lib/format'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import TextField from '../../components/ui/TextField'
import StatusMessage from '../../components/ui/StatusMessage'
import { deleteBanner, listBanners, saveBanner } from '../store/store.api'
import AdminLayout from './AdminLayout'
import { ImageUploader } from './ImageUploader'
import { useNotice } from './useNotice'

const loadAll = () => listBanners({ includeInactive: true })

function BannerForm({ banner, onClose, onSaved }) {
  const [values, setValues] = useState({
    title: banner?.title ?? '',
    subtitle: banner?.subtitle ?? '',
    image: banner?.image ?? '',
    ctaLabel: banner?.ctaLabel ?? '',
    titleEn: banner?.titleEn ?? '',
    subtitleEn: banner?.subtitleEn ?? '',
    ctaLabelEn: banner?.ctaLabelEn ?? '',
    ctaUrl: banner?.ctaUrl ?? '',
    sortOrder: banner?.sortOrder ?? 0,
    active: banner?.active ?? true,
    showMascot: banner?.showMascot ?? false,
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      onSaved(await saveBanner(banner?.id, values))
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <Modal title={banner ? 'Editar banner' : 'Nuevo banner'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField label="Título" name="title" required placeholder="EL RITUAL EMPIEZA AQUÍ" value={values.title} onChange={handleChange} />
        <TextField label="Etiqueta (píldora)" name="subtitle" placeholder="NUEVO DROP" value={values.subtitle} onChange={handleChange} />
        <div className="grid sm:grid-cols-3 gap-4">
          <TextField label="Title (English)" name="titleEn" value={values.titleEn} onChange={handleChange} />
          <TextField label="Tag (English)" name="subtitleEn" value={values.subtitleEn} onChange={handleChange} />
          <TextField label="Button (English)" name="ctaLabelEn" value={values.ctaLabelEn} onChange={handleChange} />
        </div>
        <ImageUploader label="Imagen (horizontal)" value={values.image} onChange={(image) => setValues((prev) => ({ ...prev, image }))} aspect="aspect-video" />
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label="Texto del botón" name="ctaLabel" placeholder="COMPRAR" value={values.ctaLabel} onChange={handleChange} />
          <TextField
            label="Enlace del botón"
            name="ctaUrl"
            placeholder="/categoria/vape-nic"
            hint="Ruta de la tienda o enlace completo."
            value={values.ctaUrl}
            onChange={handleChange}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 items-center">
          <TextField label="Orden" name="sortOrder" type="number" min="0" value={values.sortOrder} onChange={handleChange} />
          <label className="flex items-center gap-3 text-paper cursor-pointer mt-6">
            <input type="checkbox" name="active" checked={values.active} onChange={handleChange} className="accent-glow h-4 w-4" />
            Activo
          </label>
        </div>
        <label className="flex items-center gap-3 text-paper cursor-pointer">
          <input type="checkbox" name="showMascot" checked={values.showMascot} onChange={handleChange} className="accent-glow h-4 w-4" />
          Escena del ritual: fondo de espacio animado, logo y personaje (la imagen queda solo como miniatura)
        </label>
        {error && <p className="text-brasa text-sm font-mono">{error}</p>}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            CANCELAR
          </Button>
          <Button type="submit" disabled={saving || !values.image}>
            {saving ? 'GUARDANDO…' : 'GUARDAR'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default function AdminBannersPage() {
  const { data: banners, loading, error, reload } = useAsync(loadAll)
  const [editing, setEditing] = useState(undefined)
  const [notice, notify] = useNotice()

  async function handleDelete(banner) {
    if (!window.confirm(`¿Eliminar el banner "${banner.title}"?`)) return
    try {
      await deleteBanner(banner.id)
      notify('Banner eliminado')
      reload()
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  return (
    <AdminLayout title="Banners" actions={<Button onClick={() => setEditing(null)}>+ NUEVO BANNER</Button>}>
      <p className="mb-6 text-sm text-bruma">Carrusel principal del inicio. Se muestran los activos, en orden.</p>
      {notice && <p className={`mb-6 font-mono text-sm ${notice.type === 'error' ? 'text-brasa' : 'text-resina'}`}>{notice.text}</p>}
      <StatusMessage loading={loading} error={error} onRetry={reload} />
      {banners?.length === 0 && <p className="text-bruma">No hay banners. El inicio arrancará directo en los productos.</p>}

      <ul className="grid sm:grid-cols-2 gap-4">
        {banners?.map((banner) => (
          <li key={banner.id} className={`rounded-3xl border border-paper/10 bg-ritual/30 ${banner.active ? '' : 'opacity-50'}`}>
            <div className="relative aspect-video overflow-hidden">
              {/* Banners de video: se muestra su póster (.webp con el mismo nombre) */}
              <img src={imageUrl(banner.image).replace(/\.(mp4|webm)$/i, '.webp')} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-void to-transparent" />
              <p className="absolute bottom-3 left-4 right-4 font-impact text-3xl tracking-wide text-paper leading-none">{banner.title}</p>
            </div>
            <div className="flex items-center justify-between gap-2 p-3">
              <p className="font-mono text-xs text-bruma">
                #{banner.sortOrder} {banner.active ? '' : '· INACTIVO'} {banner.showMascot && '· CON PERSONAJES'} {banner.ctaUrl && `· → ${banner.ctaUrl}`}
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setEditing(banner)}>
                  EDITAR
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(banner)}>
                  ✕
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {editing !== undefined && (
        <BannerForm
          banner={editing}
          onClose={() => setEditing(undefined)}
          onSaved={() => {
            setEditing(undefined)
            notify('Banner guardado')
            reload()
          }}
        />
      )}
    </AdminLayout>
  )
}
