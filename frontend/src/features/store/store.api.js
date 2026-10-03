import api from '../../lib/api'

export async function getSettings() {
  const { data } = await api.get('/settings')
  return data.settings
}

export async function updateSettings(payload) {
  const { data } = await api.put('/settings', payload)
  return data.settings
}

// { includeInactive: true } solo tiene efecto para administradores.
export async function listCategories(params) {
  const { data } = await api.get('/categories', { params })
  return data.categories
}

export async function saveCategory(slug, payload) {
  const { data } = slug ? await api.put(`/categories/${slug}`, payload) : await api.post('/categories', payload)
  return data.category
}

export async function deleteCategory(slug) {
  await api.delete(`/categories/${slug}`)
}

export async function listBanners(params) {
  const { data } = await api.get('/banners', { params })
  return data.banners
}

export async function saveBanner(id, payload) {
  const { data } = id ? await api.put(`/banners/${id}`, payload) : await api.post('/banners', payload)
  return data.banner
}

export async function deleteBanner(id) {
  await api.delete(`/banners/${id}`)
}

export async function subscribe(email) {
  await api.post('/subscribers', { email })
}

export async function listSubscribers() {
  const { data } = await api.get('/subscribers')
  return data.subscribers
}

export async function uploadImage(file) {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post('/uploads', form)
  return data.url
}
