import { formatPrice } from '@/utils/format'
import { Button } from '@/components/atoms/Button'
import { Heading } from '@/components/atoms/Heading'
import { Alert } from '@/components/molecules/Alert'

type CartSummaryProps = Readonly<{
  total: number
  isLoading?: boolean
  /** For example, when there is not enough stock. */
  error?: string
  onPlaceOrder: () => void
}>

export const CartSummary = ({ total, isLoading = false, error, onPlaceOrder }: CartSummaryProps) => {
  return (
    <section aria-label="Order summary" className="flex flex-col gap-6 rounded-panel bg-sand p-6">
      <Heading level={2} size={3}>
        Summary
      </Heading>
      <p className="flex justify-between font-semibold">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </p>
      {error && <Alert>{error}</Alert>}
      <Button isLoading={isLoading} disabled={total === 0} onClick={onPlaceOrder}>
        Place order
      </Button>
    </section>
  )
}
