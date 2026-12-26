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

type PlaceOrderOptions = Readonly<{
  onPlaced: () => void | Promise<void>
  /** Loads the products again, to show the new stock. */
  onProductsChanged: () => void
}>

export const usePlaceOrder = ({ onPlaced, onProductsChanged }: PlaceOrderOptions) => {
  const { cart, dispatch } = useCart()
  const [order, setOrder] = useState<OrderState>({ status: 'idle' })

  const showError = (error: unknown) => {
    if (!(error instanceof ApiError)) throw error

    const message = error.code && productsChanged[error.code]
    setOrder({ status: 'failed', message: message ?? error.message })

    if (message) onProductsChanged()
  }

  const placeOrder = async () => {
    setOrder({ status: 'sending' })

    try {
      await requestOrder(cart)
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
