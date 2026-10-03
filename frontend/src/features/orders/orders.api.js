import api from '../../lib/api'

export async function createOrder(payload) {
  const { data } = await api.post('/orders', payload)
  return data.order
}

export async function listMyOrders() {
  const { data } = await api.get('/orders/mine')
  return data.orders
}

export async function trackOrder(number, phone) {
  const { data } = await api.get(`/orders/track/${encodeURIComponent(number)}`, { params: { phone } })
  return data.order
}

// --- Administración ---

export async function listOrders(params) {
  const { data } = await api.get('/orders', { params })
  return data
}

export async function updateOrderStatus(id, status) {
  const { data } = await api.patch(`/orders/${id}/status`, { status })
  return data.order
}

export async function getOrderStats() {
  const { data } = await api.get('/orders/stats')
  return data.stats
}
