import { useState } from 'react'
import { ApiError, type ErrorCode } from '@/lib/apiClient'
import { requestOrder } from '../api/ordersApi'
import { useCart } from './useCart'

/** One state at a time: an order cannot be `sending` and have an error together. */
export type OrderState = Readonly<{ status: 'idle' } | { status: 'sending' } | { status: 'failed'; message: string }>

/** With these errors, the products changed after the page loaded them. */
const productsChanged: Partial<Record<ErrorCode, string>> = {
  INSUFFICIENT_STOCK: 'There is not enough stock. Check the products in your cart.',
  PRODUCT_NOT_FOUND: 'A product is not for sale anymore. Remove it from your cart.',
  VERSION_CONFLICT: 'Another person bought one of these products at the same time. Try again.',
}

/** With these errors, the API knows the key from another try. */
const keyWasUsed: Partial<Record<ErrorCode, string>> = {
  DUPLICATE_ORDER: 'We are still working on your order. Wait a moment and try again. You will get only one order.',
  IDEMPOTENCY_KEY_REUSED:
    'We already have an order from you with other products or quantities. To place this order too, try again.',
}

type PlaceOrderOptions = Readonly<{
  onPlaced: () => void | Promise<void>
  /** Loads the products again, to show the new stock. */
  onProductsChanged: () => void
}>

export const usePlaceOrder = ({ onPlaced, onProductsChanged }: PlaceOrderOptions) => {
  const { cart, orderKey, dispatch } = useCart()
  const [order, setOrder] = useState<OrderState>({ status: 'idle' })

  const showError = (error: unknown) => {
    if (!(error instanceof ApiError)) throw error

    const { code } = error
    const message = code && (productsChanged[code] ?? keyWasUsed[code])
    setOrder({ status: 'failed', message: message ?? error.message })

    if (code && productsChanged[code]) onProductsChanged()
    // This key can never work for this cart. The next try gets a new one.
    if (code === 'IDEMPOTENCY_KEY_REUSED') dispatch({ type: 'setOrderKey', orderKey: null })
  }

  const placeOrder = async () => {
    // A new try sends the same key. The key is created here and not in the reducer, because a reducer must be pure.
    const key = orderKey ?? crypto.randomUUID()

    dispatch({ type: 'setOrderKey', orderKey: key })
    setOrder({ status: 'sending' })

    try {
      await requestOrder(cart, key)
    } catch (error) {
      showError(error)
      return
    }

    // First the next page, and then the empty cart. If not, the user sees "Your cart is empty" for a moment.
    await onPlaced()
    dispatch({ type: 'clear' })
  }

  return { order, placeOrder }
}
