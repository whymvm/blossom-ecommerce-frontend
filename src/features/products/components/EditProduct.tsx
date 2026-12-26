import { Button } from '@/components/atoms/Button'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Alert } from '@/components/molecules/Alert'
import { EmptyState } from '@/components/molecules/EmptyState'
import { useLoad } from '@/hooks/useLoad'
import { requestProduct } from '../api/productsApi'
import { ProductForm } from './ProductForm'

type EditProductProps = Readonly<{
  /** Use it also as the `key`. */
  id: string
  onSaved: (name: string) => void | Promise<void>
}>

/** Loads the product first, so the form starts with the data and the stock of this moment. */
export const EditProduct = ({ id, onSaved }: EditProductProps) => {
  const { state, retry } = useLoad(requestProduct, id)

  switch (state.status) {
    case 'loading':
      return (
        <div>
          <output className="sr-only">Loading product</output>
          <Skeleton className="h-96 max-w-xl" />
        </div>
      )
    case 'error':
      // The API answers BAD_REQUEST when the id in the link does not have the correct form.
      if (state.error.code === 'PRODUCT_NOT_FOUND' || state.error.code === 'BAD_REQUEST') {
        return <EmptyState title="Product not found" action={<Button href="/admin/products">See all products</Button>} />
      }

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
      return <ProductForm product={state.data} onSaved={onSaved} />
    default:
      return state satisfies never
  }
}
