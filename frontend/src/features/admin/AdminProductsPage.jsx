import { useMemo, useState } from 'react'
import { useAsync } from '../../lib/useAsync'
import { formatPrice } from '../../lib/format'
import Button from '../../components/ui/Button'
import StatusMessage from '../../components/ui/StatusMessage'
import { listCategories } from '../store/store.api'
import { deleteProduct, listProducts, updateProduct } from '../catalog/products.api'
import ProductImage from '../catalog/ProductImage'
import AdminLayout from './AdminLayout'
import ProductFormModal from './ProductFormModal'
import { useNotice } from './useNotice'

const loadAll = async () => {
  const [products, categories] = await Promise.all([
    listProducts({ includeInactive: true }),
    listCategories({ includeInactive: true }),
  ])
  return { products, categories }
}

function StockLabel({ stock }) {
  if (stock == null) return <span className="text-bruma">sin control de stock</span>
  if (stock === 0) return <span className="text-brasa">agotado</span>
  return <span className={stock <= 3 ? 'text-resina' : 'text-bruma'}>{stock} en stock</span>
}

// editing: undefined = modal cerrado, null = producto nuevo, objeto = edición.
export default function AdminProductsPage() {
  const { data, loading, error, reload } = useAsync(loadAll)
  const products = data?.products
  const categories = useMemo(() => data?.categories ?? [], [data])
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(undefined)
  const [notice, notify] = useNotice()

  const groups = useMemo(() => {
    const term = query.trim().toLowerCase()
    const visible = (products ?? []).filter((p) => !term || p.name.toLowerCase().includes(term))
    return categories
      .map((category) => ({ ...category, items: visible.filter((p) => p.category === category.slug) }))
      .filter((group) => group.items.length > 0)
  }, [products, categories, query])

  function handleSaved(product) {
    setEditing(undefined)
    notify(`Guardado: ${product.name}`)
    reload()
  }

  async function run(action, successText) {
    try {
      await action()
      notify(successText)
      reload()
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  function handleToggleActive(product) {
    run(
      () => updateProduct(product.slug, { active: !product.active }),
      `${product.name} ${product.active ? 'oculto del catálogo' : 'visible en el catálogo'}`
    )
  }

  function handleDelete(product) {
    if (!window.confirm(`¿Eliminar "${product.name}"?\n\nEsta acción no se puede deshacer.`)) return
    run(() => deleteProduct(product.slug), `Eliminado: ${product.name}`)
  }

  return (
    <AdminLayout title="Productos" actions={<Button onClick={() => setEditing(null)}>+ AGREGAR PRODUCTO</Button>}>
      <input
        type="search"
        placeholder="Buscar por nombre…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full mb-6 bg-void border border-paper/20 px-4 py-3 text-paper focus:outline-none focus:border-glow"
      />

      {notice && (
        <p className={`mb-6 font-mono text-sm ${notice.type === 'error' ? 'text-brasa' : 'text-resina'}`}>{notice.text}</p>
      )}

      <StatusMessage loading={loading} error={error} onRetry={reload} loadingText="Cargando productos…" />

      {products && groups.length === 0 && <p className="text-bruma">No hay productos que coincidan.</p>}

      {groups.map((group) => (
        <section key={group.slug} className="mb-10">
          <h2 className="font-impact tracking-widest text-bruma mb-3">
            {group.name.toUpperCase()} ({group.items.length})
          </h2>
          <ul className="divide-y divide-paper/10 border border-paper/10">
            {group.items.map((product) => (
              <li
                key={product.slug}
                className={`flex flex-wrap items-center gap-4 p-3 bg-ritual/30 ${product.active ? '' : 'opacity-50'}`}
              >
                <div className="h-14 w-14 shrink-0 flex items-center justify-center overflow-hidden bg-void">
                  <ProductImage product={product} className="h-full w-full object-cover" emojiClassName="text-2xl" />
                </div>
                <div className="flex-1 min-w-40">
                  <p className="text-paper truncate">
                    {product.featured && <span className="mr-2 text-resina" title="Destacado">★</span>}
                    {product.name}
                    {product.brand && <span className="ml-2 font-mono text-[11px] text-bruma">{product.brand}</span>}
                    {!product.active && <span className="ml-2 font-mono text-[10px] text-bruma">(OCULTO)</span>}
                  </p>
                  <p className="font-mono text-xs">
                    <span className="text-brasa">{formatPrice(product.price)}</span>
                    {product.tag && <span className="text-bruma"> · {product.tag}</span>}
                    <span> · </span>
                    <StockLabel stock={product.stock} />
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setEditing(product)}>
                    EDITAR
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleToggleActive(product)}>
                    {product.active ? 'OCULTAR' : 'MOSTRAR'}
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(product)}>
                    ELIMINAR
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {editing !== undefined && (
        <ProductFormModal
          product={editing}
          categories={categories}
          onClose={() => setEditing(undefined)}
          onSaved={handleSaved}
        />
      )}
    </AdminLayout>
  )
}
