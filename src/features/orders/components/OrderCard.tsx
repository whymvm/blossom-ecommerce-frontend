import { formatDate, formatPrice } from '@/utils/format'
import { Badge } from '@/components/atoms/Badge'
import { Heading } from '@/components/atoms/Heading'
import { Text } from '@/components/atoms/Text'
import type { Order } from '../api/ordersApi'
import { orderStatuses } from '../utils/statuses'

type OrderCardProps = Omit<Order, 'id'>

export const OrderCard = ({ createdAt, status, items, total }: OrderCardProps) => {
  const { label, tone } = orderStatuses[status]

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
