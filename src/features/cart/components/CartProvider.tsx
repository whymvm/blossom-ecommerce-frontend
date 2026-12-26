import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { CartContext } from '../hooks/useCart'
import { cartReducer } from '../utils/cart'
import { loadCart, saveCart } from '../utils/savedCart'

type CartProviderProps = Readonly<{ children: ReactNode }>

/** Keeps the cart and shares it with all the components inside. Read and change it with `useCart`. */
export const CartProvider = ({ children }: CartProviderProps) => {
  const [state, dispatch] = useReducer(cartReducer, null, loadCart)

  useEffect(() => saveCart(state), [state])

  const value = useMemo(() => ({ ...state, dispatch }), [state])

  return <CartContext value={value}>{children}</CartContext>
}
