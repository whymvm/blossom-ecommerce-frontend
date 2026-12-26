import { Button } from '@/components/atoms/Button'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Alert } from '@/components/molecules/Alert'
import { EmptyState } from '@/components/molecules/EmptyState'
import { useLoad } from '@/hooks/useLoad'
import { requestOrders } from '../api/ordersApi'
import { OrderCard } from './OrderCard'

const ALL_ORDERS = ''

export const OrderHistory = () => {
  const { state, retry } = useLoad(requestOrders, ALL_ORDERS)

  switch (state.status) {
    case 'loading':
      return (
        <div className="flex flex-col gap-6">
          <output className="sr-only">Loading orders</output>
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      )
    case 'error':
      return (
        <Alert
          action={
            <Button variant="secondary" onClick={retry}>
              Try again
            </Button>
          }
        >
          {state.error.message}
        </Alert>
      )
    case 'success':
      if (state.data.length === 0) {
        return <EmptyState title="You have no orders yet" action={<Button href="/products">See products</Button>} />
      }

      return (
        <ul className="flex flex-col gap-6">
          {state.data.map(({ id, ...order }) => (
            <li key={id}>
              <OrderCard {...order} />
            </li>
          ))}
        </ul>
      )
    default:
      return state satisfies never
  }
}
