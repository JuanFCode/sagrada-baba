import { useState } from 'react'
import TextField from '../../components/ui/TextField'
import Button from '../../components/ui/Button'
import { CATEGORIES } from '../catalog/categories'
import { createProduct, updateProduct } from '../catalog/products.api'
import ProductImage from '../catalog/ProductImage'
import { specsToText, textToSpecs } from './specs'

function toFormValues(product) {
  return {
    name: product?.name ?? '',
    price: product?.price ?? '',
    category: product?.category ?? CATEGORIES[0].key,
    tag: product?.tag ?? '',
    emoji: product?.emoji ?? '',
    image: product?.image ?? '',
    description: product?.description ?? '',
    specs: specsToText(product?.specs),
    stock: product?.stock ?? '',
    active: product?.active ?? true,
  }
}

// Crear (product = null) o editar un producto existente.
export default function ProductFormModal({ product, onClose, onSaved }) {
  const [values, setValues] = useState(() => toFormValues(product))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSaving(true)
    const payload = { ...values, specs: textToSpecs(values.specs) }
    try {
      const saved = product ? await updateProduct(product.slug, payload) : await createProduct(payload)
      onSaved(saved)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-void/80 backdrop-blur-sm p-4 md:p-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl border border-paper/10 bg-ritual p-6 md:p-8 flex flex-col gap-5"
      >
        <h2 className="font-display text-2xl text-paper">{product ? `Editar: ${product.name}` : 'Agregar producto'}</h2>

        <TextField label="Nombre" name="name" required value={values.name} onChange={handleChange} />

        <div className="grid grid-cols-2 gap-4">
          <TextField label="Precio" name="price" type="number" min="1" step="1" required value={values.price} onChange={handleChange} />
          <label className="flex flex-col gap-2">
            <span className="font-mono text-xs text-bruma tracking-wide uppercase">Categoría</span>
            <select
              name="category"
              value={values.category}
              onChange={handleChange}
              className="bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
            >
              {CATEGORIES.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4 items-start">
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
          <label className="flex items-center gap-3 mt-8 text-paper cursor-pointer">
            <input type="checkbox" name="active" checked={values.active} onChange={handleChange} className="accent-glow h-4 w-4" />
            Visible en el catálogo
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TextField label="Etiqueta" name="tag" placeholder="BESTSELLER" value={values.tag} onChange={handleChange} />
          <TextField label="Emoji" name="emoji" placeholder="💨" value={values.emoji} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-4 items-end">
          <TextField
            label="Imagen"
            name="image"
            placeholder="product-ejemplo.jpeg o https://…"
            hint="Archivo en frontend/public/images o URL completa."
            value={values.image}
            onChange={handleChange}
          />
          <div className="h-20 w-20 flex items-center justify-center overflow-hidden border border-paper/10 bg-void mb-6">
            <ProductImage
              key={values.image}
              product={{ ...values, name: values.name || 'Vista previa' }}
              className="h-full w-full object-cover"
              emojiClassName="text-3xl"
            />
          </div>
        </div>

        <TextField label="Descripción" name="description" as="textarea" rows={3} required value={values.description} onChange={handleChange} />
        <TextField
          label="Especificaciones"
          name="specs"
          as="textarea"
          rows={5}
          placeholder={'Puffs: 5,000\nMarca: Lost Mary'}
          hint="Una por línea, formato Clave: valor."
          value={values.specs}
          onChange={handleChange}
        />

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
    </div>
  )
}
