import type { ReactNode } from 'react'
import { Heading } from '@/components/atoms/Heading'
import { Text } from '@/components/atoms/Text'

type EmptyStateProps = Readonly<{ title: string; description?: string; action?: ReactNode }>

/** For a list with nothing to show: no products found, empty cart, no orders. */
export const EmptyState = ({ title, description, action }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center gap-4 rounded-panel bg-gray-50 px-6 py-16 text-center">
      <Heading level={2} size={3}>
        {title}
      </Heading>
      {description && <Text size="base">{description}</Text>}
      {action}
    </div>
  )
}
