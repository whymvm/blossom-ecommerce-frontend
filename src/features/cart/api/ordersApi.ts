import { request } from '@/lib/apiClient'
import type { Cart } from '../utils/cart'

/** Sends only ids and quantities. The API uses its own prices. */
export const requestOrder = (cart: Cart) => {
  const items = Object.entries(cart).map(([productId, quantity]) => ({ productId, quantity }))

  return request<void>('/orders', { method: 'POST', body: { items }, needsToken: true })
}
