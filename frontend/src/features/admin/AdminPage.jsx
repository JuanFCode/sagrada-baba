import { useMemo, useState } from 'react'
import { useAsync } from '../../lib/useAsync'
import { formatPrice } from '../../lib/format'
import Navbar from '../../components/layout/Navbar'
import Button from '../../components/ui/Button'
import StatusMessage from '../../components/ui/StatusMessage'
import { CATEGORIES } from '../catalog/categories'
import { deleteProduct, listProducts } from '../catalog/products.api'
import ProductImage from '../catalog/ProductImage'
import ProductFormModal from './ProductFormModal'

// editing: undefined = modal cerrado, null = producto nuevo, objeto = edición.
export default function AdminPage() {
  const { data: products, loading, error, reload } = useAsync(listProducts)
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(undefined)
  const [notice, setNotice] = useState(null)

  const groups = useMemo(() => {
    const term = query.trim().toLowerCase()
    const visible = (products ?? []).filter((p) => !term || p.name.toLowerCase().includes(term))
    return CATEGORIES.map((category) => ({
      ...category,
      items: visible.filter((p) => p.category === category.key),
    })).filter((group) => group.items.length > 0)
  }, [products, query])

  function notify(text, type = 'ok') {
    setNotice({ text, type })
    setTimeout(() => setNotice((current) => (current?.text === text ? null : current)), 5000)
  }

  function handleSaved(product) {
    setEditing(undefined)
    notify(`Guardado: ${product.name}`)
    reload()
  }

  async function handleDelete(product) {
    if (!window.confirm(`¿Eliminar "${product.name}"?\n\nEsta acción no se puede deshacer.`)) return
    try {
      await deleteProduct(product.slug)
      notify(`Eliminado: ${product.name}`)
      reload()
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-void px-6 md:px-10 pt-32 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-impact text-resina text-xs tracking-[0.3em] mb-2">PANEL</p>
              <h1 className="font-display text-3xl md:text-4xl text-paper">Productos</h1>
            </div>
            <Button onClick={() => setEditing(null)}>+ AGREGAR PRODUCTO</Button>
          </div>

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
            <section key={group.key} className="mb-10">
              <h2 className="font-impact tracking-widest text-bruma mb-3">
                {group.label.toUpperCase()} ({group.items.length})
              </h2>
              <ul className="divide-y divide-paper/10 border border-paper/10">
                {group.items.map((product) => (
                  <li key={product.slug} className="flex items-center gap-4 p-3 bg-ritual/30">
                    <div className="h-14 w-14 shrink-0 flex items-center justify-center overflow-hidden bg-void">
                      <ProductImage product={product} className="h-full w-full object-cover" emojiClassName="text-2xl" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-paper truncate">{product.name}</p>
                      <p className="font-mono text-xs">
                        <span className="text-brasa">{formatPrice(product.price)}</span>
                        {product.tag && <span className="text-bruma"> · {product.tag}</span>}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setEditing(product)}>
                        EDITAR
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
        </div>
      </main>

      {editing !== undefined && (
        <ProductFormModal product={editing} onClose={() => setEditing(undefined)} onSaved={handleSaved} />
      )}
    </>
  )
}
