import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import { createProduct, updateProduct } from '../catalog/products.api'
import { GalleryUploader, ImageUploader } from './ImageUploader'
import { specsToText, textToSpecs } from './specs'

function toFormValues(product, categories) {
  return {
    name: product?.name ?? '',
    brand: product?.brand ?? '',
    price: product?.price ?? '',
    compareAtPrice: product?.compareAtPrice ?? '',
    category: product?.category ?? categories[0]?.slug ?? '',
    tag: product?.tag ?? '',
    emoji: product?.emoji ?? '',
    image: product?.image ?? '',
    images: product?.images ?? [],
    description: product?.description ?? '',
    specs: specsToText(product?.specs),
    nameEn: product?.nameEn ?? '',
    tagEn: product?.tagEn ?? '',
    descriptionEn: product?.descriptionEn ?? '',
    specsEn: specsToText(product?.specsEn),
    stock: product?.stock ?? '',
    active: product?.active ?? true,
    featured: product?.featured ?? false,
  }
}

function Checkbox({ name, checked, onChange, children }) {
  return (
    <label className="flex items-center gap-3 text-paper cursor-pointer">
      <input type="checkbox" name={name} checked={checked} onChange={onChange} className="accent-glow h-4 w-4" />
      {children}
    </label>
  )
}

// Crear (product = null) o editar un producto existente.
export default function ProductFormModal({ product, categories, onClose, onSaved }) {
  const [values, setValues] = useState(() => toFormValues(product, categories))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const set = (name) => (value) => setValues((prev) => ({ ...prev, [name]: value }))

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSaving(true)
    const payload = { ...values, specs: textToSpecs(values.specs), specsEn: textToSpecs(values.specsEn) }
    try {
      const saved = product ? await updateProduct(product.slug, payload) : await createProduct(payload)
      onSaved(saved)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <Modal title={product ? `Editar: ${product.name}` : 'Agregar producto'} onClose={onClose} width="max-w-3xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid sm:grid-cols-[2fr_1fr] gap-4">
          <TextField label="Nombre" name="name" required value={values.name} onChange={handleChange} />
          <TextField label="Marca" name="brand" placeholder="Opcional" value={values.brand} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <TextField label="Precio" name="price" type="number" min="1" step="1" required value={values.price} onChange={handleChange} />
          <TextField
            label="Precio antes"
            name="compareAtPrice"
            type="number"
            min="1"
            step="1"
            placeholder="Sin oferta"
            hint="Se muestra tachado."
            value={values.compareAtPrice}
            onChange={handleChange}
          />
          <label className="flex flex-col gap-2 col-span-2 sm:col-span-1">
            <span className="font-mono text-xs text-bruma tracking-wide uppercase">Categoría</span>
            <select
              name="category"
              value={values.category}
              onChange={handleChange}
              className="bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                  {c.active ? '' : ' (oculta)'}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 items-start">
          <TextField
            label="Stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            placeholder="Sin control"
            hint="Vacío = siempre disponible."
            value={values.stock}
            onChange={handleChange}
          />
          <TextField label="Etiqueta" name="tag" placeholder="NUEVO, TOP VENTAS…" value={values.tag} onChange={handleChange} />
          <TextField label="Emoji (sin foto)" name="emoji" placeholder="💨" value={values.emoji} onChange={handleChange} />
        </div>

        <div className="flex flex-wrap gap-6">
          <Checkbox name="active" checked={values.active} onChange={handleChange}>
            Visible en la tienda
          </Checkbox>
          <Checkbox name="featured" checked={values.featured} onChange={handleChange}>
            Destacado en el inicio
          </Checkbox>
        </div>

        <div className="grid sm:grid-cols-[200px_1fr] gap-6">
          <ImageUploader label="Foto principal" value={values.image} onChange={set('image')} />
          <GalleryUploader label="Más fotos" value={values.images} onChange={set('images')} />
        </div>

        <TextField label="Descripción" name="description" as="textarea" rows={3} required value={values.description} onChange={handleChange} />
        <TextField
          label="Especificaciones"
          name="specs"
          as="textarea"
          rows={4}
          placeholder={'Puffs: 5,000\nSabor: Mango'}
          hint="Una por línea, formato Clave: valor."
          value={values.specs}
          onChange={handleChange}
        />

        {/* Versión en inglés de la tienda (ES | EN). Vacío = se muestra el español. */}
        <details className="rounded-2xl border border-paper/15 p-4" open={Boolean(values.nameEn || values.descriptionEn)}>
          <summary className="cursor-pointer font-heavy font-extrabold uppercase text-sm text-paper">English (opcional)</summary>
          <div className="mt-4 flex flex-col gap-4">
            <div className="grid sm:grid-cols-[2fr_1fr] gap-4">
              <TextField label="Name" name="nameEn" placeholder="Vacío = igual al español" value={values.nameEn} onChange={handleChange} />
              <TextField label="Tag" name="tagEn" placeholder="NEW, TOP SELLER…" value={values.tagEn} onChange={handleChange} />
            </div>
            <TextField label="Description" name="descriptionEn" as="textarea" rows={3} value={values.descriptionEn} onChange={handleChange} />
            <TextField
              label="Specs"
              name="specsEn"
              as="textarea"
              rows={4}
              placeholder={'Puffs: 5,000\nFlavor: Mango'}
              hint="Una por línea, formato Key: value."
              value={values.specsEn}
              onChange={handleChange}
            />
          </div>
        </details>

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
