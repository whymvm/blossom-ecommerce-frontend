import type { Cart } from './cart'

const KEY = 'cart'

const isQuantity = (value: unknown) => typeof value === 'number' && Number.isInteger(value) && value > 0

/** Checks data from outside, because TypeScript only checks our own code. */
const isCart = (data: unknown): data is Cart =>
  typeof data === 'object' && data !== null && !Array.isArray(data) && Object.values(data).every(isQuantity)

const readSavedData = (): unknown => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

/** Broken data gives an empty cart. */
export const loadCart = (): Cart => {
  const data = readSavedData()

  return isCart(data) ? data : {}
}

export const saveCart = (cart: Cart) => localStorage.setItem(KEY, JSON.stringify(cart))
