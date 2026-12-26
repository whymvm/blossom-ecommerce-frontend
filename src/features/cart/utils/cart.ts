/** The quantity of each product, by product id. A product cannot be there two times. */
export type Cart = Readonly<Record<string, number>>

export type CartState = Readonly<{
  cart: Cart
  /**
   * The `Idempotency-Key` of the order. The API creates only one order for each key.
   * It is null until the user sends this cart for the first time.
   */
  orderKey: string | null
}>

type CartChange = Readonly<
  | { type: 'add'; productId: string }
  | { type: 'changeQuantity'; productId: string; quantity: number }
  | { type: 'remove'; productId: string }
  | { type: 'clear' }
>

export type CartAction = CartChange | Readonly<{ type: 'setOrderKey'; orderKey: string | null }>

export const EMPTY_CART: CartState = { cart: {}, orderKey: null }

const changeCart = (cart: Cart, change: CartChange): Cart => {
  switch (change.type) {
    case 'add':
      return { ...cart, [change.productId]: (cart[change.productId] ?? 0) + 1 }
    case 'changeQuantity':
      return { ...cart, [change.productId]: change.quantity }
    case 'remove':
      return Object.fromEntries(Object.entries(cart).filter(([productId]) => productId !== change.productId))
    case 'clear':
      return {}
    default:
      return change satisfies never
  }
}

/** Each change of the cart removes the key, because a different cart is a different order. */
export const cartReducer = (state: CartState, action: CartAction): CartState => {
  if (action.type === 'setOrderKey') return { ...state, orderKey: action.orderKey }

  return { cart: changeCart(state.cart, action), orderKey: null }
}

/** Two lamps and one book are three units. */
export const countUnits = (cart: Cart) => Object.values(cart).reduce((total, quantity) => total + quantity, 0)
