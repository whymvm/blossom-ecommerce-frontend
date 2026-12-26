import { request } from '@/lib/apiClient'
import type { Cart } from '../utils/cart'

/**
 * Sends only ids and quantities. The API uses its own prices.
 * With the same key and the same cart, the API returns the first order and does not create another one.
 */
export const requestOrder = (cart: Cart, orderKey: string) => {
  const items = Object.entries(cart).map(([productId, quantity]) => ({ productId, quantity }))

  return request<void>('/orders', { method: 'POST', body: { items }, needsToken: true, idempotencyKey: orderKey })
}
