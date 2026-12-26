import { createContext, useContext, type Dispatch } from 'react'
import type { CartAction, CartState } from '../utils/cart'

type CartContextValue = CartState & Readonly<{ dispatch: Dispatch<CartAction> }>

export const CartContext = createContext<CartContextValue | null>(null)

export const useCart = () => {
  const value = useContext(CartContext)

  if (!value) throw new Error('useCart needs a CartProvider above it')

  return value
}
