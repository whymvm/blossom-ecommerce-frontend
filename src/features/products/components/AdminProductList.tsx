import { useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Alert } from '@/components/molecules/Alert'
import { EmptyState } from '@/components/molecules/EmptyState'
import { useLoad } from '@/hooks/useLoad'
import { requestProducts, type Product } from '../api/productsApi'
import { AdminProductItem } from './AdminProductItem'
import { DeleteProductDialog } from './DeleteProductDialog'

const ALL_PRODUCTS = ''

/** To load the products again after a delete, give the list a new `key`. */
type AdminProductListProps = Readonly<{ onDeleted: (name: string) => void }>

export const AdminProductList = ({ onDeleted }: AdminProductListProps) => {
  const { state, retry } = useLoad(requestProducts, ALL_PRODUCTS)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)

  switch (state.status) {
    case 'loading':
      return (
        <div className="flex flex-col gap-4">
          <output className="sr-only">Loading products</output>
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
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
        return <EmptyState title="There are no products yet" description="Add the first one." />
      }

      return (
        <>
          <ul>
            {state.data.map((product) => (
              <li key={product.id}>
                <AdminProductItem product={product} onDelete={() => setProductToDelete(product)} />
              </li>
            ))}
          </ul>
          {productToDelete && (
            <DeleteProductDialog
              product={productToDelete}
              onCancel={() => setProductToDelete(null)}
              onDeleted={onDeleted}
            />
          )}
        </>
      )
    default:
      return state satisfies never
  }
}
