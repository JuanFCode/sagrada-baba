import api from '../../lib/api'

export async function listProducts() {
  const { data } = await api.get('/products')
  return data.products
}

export async function getProduct(slug) {
  const { data } = await api.get(`/products/${encodeURIComponent(slug)}`)
  return data.product
}

export async function createProduct(payload) {
  const { data } = await api.post('/products', payload)
  return data.product
}

export async function updateProduct(slug, payload) {
  const { data } = await api.put(`/products/${encodeURIComponent(slug)}`, payload)
  return data.product
}

export async function deleteProduct(slug) {
  await api.delete(`/products/${encodeURIComponent(slug)}`)
}
