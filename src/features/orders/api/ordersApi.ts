import { createWrongDataError, request } from '@/lib/apiClient'
import { isOrderStatus, type OrderStatus } from '../utils/statuses'

/** The name and the subtotal are from the day of the order. They do not change with the product. */
type OrderItem = Readonly<{ productId: string; productName: string; quantity: number; subtotal: number }>

export type Order = Readonly<{
  id: string
  createdAt: string
  status: OrderStatus
  items: readonly OrderItem[]
  total: number
}>

const isDate = (value: unknown) => typeof value === 'string' && !Number.isNaN(Date.parse(value))

const isOrderItem = (data: unknown): data is OrderItem =>
  typeof data === 'object' &&
  data !== null &&
  'productId' in data &&
  typeof data.productId === 'string' &&
  'productName' in data &&
  typeof data.productName === 'string' &&
  'quantity' in data &&
  typeof data.quantity === 'number' &&
  'subtotal' in data &&
  typeof data.subtotal === 'number'

/** Checks data from outside, because TypeScript only checks our own code. */
const isOrder = (data: unknown): data is Order =>
  typeof data === 'object' &&
  data !== null &&
  'id' in data &&
  typeof data.id === 'string' &&
  'createdAt' in data &&
  isDate(data.createdAt) &&
  'status' in data &&
  isOrderStatus(data.status) &&
  'items' in data &&
  Array.isArray(data.items) &&
  data.items.every(isOrderItem) &&
  'total' in data &&
  typeof data.total === 'number'

/** The orders of the signed-in user, the newest first. The API knows the user from the token. */
export const requestOrders = async () => {
  const data = await request<unknown>('/orders', { needsToken: true })

  if (!Array.isArray(data) || !data.every(isOrder)) throw createWrongDataError()

  return data
}
