import { formatDate, formatPrice } from '@/utils/format'
import { Badge, type BadgeTone } from '@/components/atoms/Badge'
import { Heading } from '@/components/atoms/Heading'
import { Text } from '@/components/atoms/Text'

type OrderStatus = 'PENDING' | 'PAID' | 'CANCELLED'

const statuses: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  PENDING: { label: 'Pending', tone: 'neutral' },
  PAID: { label: 'Paid', tone: 'success' },
  CANCELLED: { label: 'Cancelled', tone: 'danger' },
}

/** The same names as the orders API. */
type OrderCardProps = Readonly<{
  createdAt: string
  status: OrderStatus
  items: readonly Readonly<{ productId: string; productName: string; quantity: number; subtotal: number }>[]
  total: number
}>

export const OrderCard = ({ createdAt, status, items, total }: OrderCardProps) => {
  const { label, tone } = statuses[status]

  return (
    <article className="rounded-card border border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between gap-4">
        <Heading level={2} size={4}>
          <time dateTime={createdAt}>{formatDate(createdAt)}</time>
        </Heading>
        <Badge tone={tone}>{label}</Badge>
      </div>
      <ul className="my-4 flex flex-col gap-2 border-y border-gray-200 py-4">
        {items.map((item) => (
          <li key={item.productId} className="flex justify-between gap-4 text-sm font-medium">
            <span>
              {item.quantity} × {item.productName}
            </span>
            <span>{formatPrice(item.subtotal)}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between">
        <Text>Total</Text>
        <span className="font-semibold">{formatPrice(total)}</span>
      </div>
    </article>
  )
}
