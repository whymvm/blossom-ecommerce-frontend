import type { BadgeTone } from '@/components/atoms/Badge'

/** The order statuses of the API, with the text and the color that the user sees. */
export const orderStatuses = {
  PENDING: { label: 'Pending', tone: 'neutral' },
  PAID: { label: 'Paid', tone: 'success' },
  CANCELLED: { label: 'Cancelled', tone: 'danger' },
} satisfies Record<string, { label: string; tone: BadgeTone }>

export type OrderStatus = keyof typeof orderStatuses

export const isOrderStatus = (value: unknown): value is OrderStatus =>
  typeof value === 'string' && Object.hasOwn(orderStatuses, value)
