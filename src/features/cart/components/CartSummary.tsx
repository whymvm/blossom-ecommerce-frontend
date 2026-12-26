import { formatPrice } from '@/utils/format'
import { Button } from '@/components/atoms/Button'
import { Heading } from '@/components/atoms/Heading'
import { Alert } from '@/components/molecules/Alert'
import type { OrderState } from '../hooks/usePlaceOrder'

type CartSummaryProps = Readonly<{
  total: number
  order: OrderState
  isSignedIn: boolean
  /** False when a product has not enough stock, and the cart was not sent before. */
  canOrder: boolean
  /** Places the order, or goes to sign in first. */
  onContinue: () => void
}>

export const CartSummary = ({ total, order, isSignedIn, canOrder, onContinue }: CartSummaryProps) => {
  return (
    <section aria-label="Order summary" className="flex flex-col gap-6 rounded-panel bg-sand p-6">
      <Heading level={2} size={3}>
        Summary
      </Heading>
      <p className="flex justify-between font-semibold">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </p>
      {order.status === 'failed' && <Alert>{order.message}</Alert>}
      <Button isLoading={order.status === 'sending'} disabled={!canOrder} onClick={onContinue}>
        {isSignedIn ? 'Place order' : 'Sign in to place the order'}
      </Button>
    </section>
  )
}
