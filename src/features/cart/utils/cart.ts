/** The quantity of each product, by product id. A product cannot be there two times. */
export type Cart = Readonly<Record<string, number>>

export type CartAction = Readonly<
  | { type: 'add'; productId: string }
  | { type: 'changeQuantity'; productId: string; quantity: number }
  | { type: 'remove'; productId: string }
  | { type: 'clear' }
>

export const cartReducer = (cart: Cart, action: CartAction): Cart => {
  switch (action.type) {
    case 'add':
      return { ...cart, [action.productId]: (cart[action.productId] ?? 0) + 1 }
    case 'changeQuantity':
      return { ...cart, [action.productId]: action.quantity }
    case 'remove':
      return Object.fromEntries(Object.entries(cart).filter(([productId]) => productId !== action.productId))
    case 'clear':
      return {}
    default:
      return action satisfies never
  }
}

/** Two lamps and one book are three units. */
export const countUnits = (cart: Cart) => Object.values(cart).reduce((total, quantity) => total + quantity, 0)
