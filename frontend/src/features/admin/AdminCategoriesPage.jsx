import { useState } from 'react'
import { useAsync } from '../../lib/useAsync'
import { imageUrl } from '../../lib/format'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import TextField from '../../components/ui/TextField'
import StatusMessage from '../../components/ui/StatusMessage'
import { deleteCategory, listCategories, saveCategory } from '../store/store.api'
import { useStore } from '../store/store.store'
import AdminLayout from './AdminLayout'
import { ImageUploader } from './ImageUploader'
import { useNotice } from './useNotice'

const loadAll = () => listCategories({ includeInactive: true })

function CategoryForm({ category, onClose, onSaved }) {
  const [values, setValues] = useState({
    name: category?.name ?? '',
    slug: '',
    description: category?.description ?? '',
    nameEn: category?.nameEn ?? '',
    descriptionEn: category?.descriptionEn ?? '',
    image: category?.image ?? '',
    sortOrder: category?.sortOrder ?? 0,
    active: category?.active ?? true,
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
    // El identificador solo se define al crear (lo usan las URLs y los productos).
    const { slug, ...rest } = values
    try {
      onSaved(await saveCategory(category?.slug, category ? rest : { ...rest, slug: slug || undefined }))
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <Modal title={category ? `Editar: ${category.name}` : 'Nueva categoría'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid sm:grid-cols-[2fr_1fr] gap-4">
          <TextField label="Nombre" name="name" required value={values.name} onChange={handleChange} />
          <TextField label="Orden" name="sortOrder" type="number" min="0" value={values.sortOrder} onChange={handleChange} />
        </div>
        {!category && (
          <TextField
            label="Identificador en la URL"
            name="slug"
            placeholder="se genera del nombre"
            hint="Ej. pods → /categoria/pods. No se puede cambiar después."
            value={values.slug}
            onChange={handleChange}
          />
        )}
        <TextField label="Descripción" name="description" as="textarea" rows={2} value={values.description} onChange={handleChange} />
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label="Name (English)" name="nameEn" placeholder="Vacío = igual al español" value={values.nameEn} onChange={handleChange} />
          <TextField label="Description (English)" name="descriptionEn" value={values.descriptionEn} onChange={handleChange} />
        </div>
        <ImageUploader label="Imagen" value={values.image} onChange={(image) => setValues((prev) => ({ ...prev, image }))} aspect="aspect-video" />
        <label className="flex items-center gap-3 text-paper cursor-pointer">
          <input type="checkbox" name="active" checked={values.active} onChange={handleChange} className="accent-glow h-4 w-4" />
          Visible en la tienda
        </label>
        {error && <p className="text-brasa text-sm font-mono">{error}</p>}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            CANCELAR
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'GUARDANDO…' : 'GUARDAR'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default function AdminCategoriesPage() {
  const { data: categories, loading, error, reload } = useAsync(loadAll)
  const refreshStore = useStore((state) => state.load)
  const [editing, setEditing] = useState(undefined)
  const [notice, notify] = useNotice()

  function afterChange(text) {
    notify(text)
    reload()
    refreshStore() // el menú de la tienda usa estas categorías
  }

  async function handleDelete(category) {
    if (!window.confirm(`¿Eliminar la categoría "${category.name}"?`)) return
    try {
      await deleteCategory(category.slug)
      afterChange(`Eliminada: ${category.name}`)
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  return (
    <AdminLayout title="Categorías" actions={<Button onClick={() => setEditing(null)}>+ NUEVA CATEGORÍA</Button>}>
      {notice && <p className={`mb-6 font-mono text-sm ${notice.type === 'error' ? 'text-brasa' : 'text-resina'}`}>{notice.text}</p>}
      <StatusMessage loading={loading} error={error} onRetry={reload} />

      <ul className="divide-y divide-paper/10 border border-paper/10">
        {categories?.map((category) => (
          <li key={category.slug} className={`flex flex-wrap items-center gap-4 p-3 bg-ritual/30 ${category.active ? '' : 'opacity-50'}`}>
            <div className="h-14 w-24 shrink-0 overflow-hidden bg-void">
              {category.image && <img src={imageUrl(category.image)} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="flex-1 min-w-40">
              <p className="text-paper">
                {category.name}
                {!category.active && <span className="ml-2 font-mono text-[10px] text-bruma">(OCULTA)</span>}
              </p>
              <p className="font-mono text-xs text-bruma">
                /categoria/{category.slug} · {category.productCount} productos · orden {category.sortOrder}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(category)}>
                EDITAR
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(category)}>
                ELIMINAR
              </Button>
            </div>
          </li>
        ))}
      </ul>

      {editing !== undefined && (
        <CategoryForm
          category={editing}
          onClose={() => setEditing(undefined)}
          onSaved={(saved) => {
            setEditing(undefined)
            afterChange(`Guardada: ${saved.name}`)
          }}
        />
      )}
    </AdminLayout>
  )
}
