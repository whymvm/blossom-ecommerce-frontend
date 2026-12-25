import type { ReactNode } from 'react'
import { Skeleton } from '@/components/atoms/Skeleton'

const skeletons = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth']

/** It is loading, or it has the `ProductCard` list. Never both. */
type ProductGridProps = Readonly<{ isLoading: true; children?: never } | { isLoading?: false; children: ReactNode }>

export const ProductGrid = ({ isLoading = false, children }: ProductGridProps) => {
  return (
    <div aria-busy={isLoading} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {isLoading ? (
        <>
          <output className="sr-only">Loading products</output>
          {skeletons.map((key) => (
            <Skeleton key={key} className="h-96" />
          ))}
        </>
      ) : (
        children
      )}
    </div>
  )
}
