import { Button } from '@/components/atoms/Button'
import { Text } from '@/components/atoms/Text'
import { useCart } from '../hooks/useCart'
import type { OrderState } from '../hooks/usePlaceOrder'
import { CartItem } from './CartItem'
import { CartSummary } from './CartSummary'

/** What the cart needs to know about a product. */
type CartProduct = Readonly<{ id: string; name: string; price: number; stock: number; imageUrl?: string | null }>

type CartDetailProps = Readonly<{
  /** The products of the API, so the prices and the stock are always new. */
  products: readonly CartProduct[]
  order: OrderState
  isSignedIn: boolean
  onContinue: () => void
}>

/** Fills the two columns of the `aside-right` layout. */
export const CartDetail = ({ products, order, isSignedIn, onContinue }: CartDetailProps) => {
  const { cart, orderKey, dispatch } = useCart()

  const lines = Object.entries(cart).map(([productId, quantity]) => ({
    productId,
    quantity,
    product: products.find(({ id }) => id === productId),
  }))
  const total = lines.reduce((sum, { product, quantity }) => sum + (product?.price ?? 0) * quantity, 0)
  const hasStock = lines.every(({ product, quantity }) => product !== undefined && quantity <= product.stock)
  // With a key, this cart was sent before. Maybe that order took the last units, so the API must decide.
  const canOrder = hasStock || orderKey !== null

  return (
    <>
      {/* The cart cannot change while the order is on its way. */}
      <fieldset aria-label="Products in your cart" disabled={order.status === 'sending'} className="min-w-0">
        {lines.map(({ productId, quantity, product }) => {
          const remove = () => dispatch({ type: 'remove', productId })

          if (!product) {
            return (
              <div key={productId} className="flex items-center justify-between gap-4 border-b border-gray-200 py-4">
                <Text>This product is not for sale anymore.</Text>
                <Button variant="plain" onClick={remove}>
                  Remove
                </Button>
              </div>
            )
          }

          return (
            <CartItem
              key={productId}
              name={product.name}
              imageUrl={product.imageUrl}
              unitPrice={product.price}
              quantity={quantity}
              stock={product.stock}
              href={`/products/${productId}`}
              onQuantityChange={(newQuantity) =>
                dispatch({ type: 'changeQuantity', productId, quantity: newQuantity })
              }
              onRemove={remove}
            />
          )
        })}
      </fieldset>
      <CartSummary
        total={total}
        order={order}
        isSignedIn={isSignedIn}
        canOrder={canOrder}
        onContinue={onContinue}
      />
    </>
  )
}
