import { EMPTY_CART, type Cart, type CartState } from './cart'

const KEY = 'cart'
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

const isQuantity = (value: unknown) => typeof value === 'number' && Number.isInteger(value) && value > 0

/** Checks data from outside, because TypeScript only checks our own code. */
const isCart = (data: unknown): data is Cart =>
  typeof data === 'object' && data !== null && !Array.isArray(data) && Object.values(data).every(isQuantity)

const isOrderKey = (data: unknown) => data === null || (typeof data === 'string' && UUID.test(data))

const isCartState = (data: unknown): data is CartState =>
  typeof data === 'object' &&
  data !== null &&
  'cart' in data &&
  isCart(data.cart) &&
  'orderKey' in data &&
  isOrderKey(data.orderKey)

const readSavedData = (): unknown => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

/** Broken data gives an empty cart. */
export const loadCart = (): CartState => {
  const data = readSavedData()

  // Before the order key, only the quantities were saved. Those carts are still good.
  if (isCart(data)) return { cart: data, orderKey: null }

  return isCartState(data) ? data : EMPTY_CART
}

export const saveCart = (state: CartState) => localStorage.setItem(KEY, JSON.stringify(state))
