import { Button } from '@/components/atoms/Button'
import { Alert } from '@/components/molecules/Alert'
import { EmptyState } from '@/components/molecules/EmptyState'
import { useLoad } from '@/hooks/useLoad'
import { requestProducts } from '../api/productsApi'
import { categoryLabels } from '../utils/categories'
import { ProductCard } from './ProductCard'
import { ProductGrid } from './ProductGrid'

type ProductResultsProps = Readonly<{
  /** The filters, as they are in the URL. Use it also as the `key`. */
  search: string
  /** The quantity of each product in the cart, by product id. */
  cart: Readonly<Record<string, number>>
  onAddToCart: (productId: string) => void
}>

export const ProductResults = ({ search, cart, onAddToCart }: ProductResultsProps) => {
  const { state, retry } = useLoad(requestProducts, search)

  switch (state.status) {
    case 'loading':
      return <ProductGrid isLoading />
    case 'error':
      // The same request gives the same error, so there is no "Try again".
      if (state.error.code === 'INVALID_FIELD') {
        return <Alert>Some filters in the link are not valid. Clear the filters.</Alert>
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
      if (state.data.length === 0) {
        return <EmptyState title="No products found" description="Change or clear the filters." />
      }

      return (
        <ProductGrid>
          {state.data.map(({ id, name, category, price, stock, imageUrl }) => (
            <ProductCard
              key={id}
              name={name}
              category={categoryLabels[category]}
              price={price}
              stock={stock}
              imageUrl={imageUrl}
              href={`/products/${id}`}
              quantityInCart={cart[id] ?? 0}
              onAddToCart={() => onAddToCart(id)}
            />
          ))}
        </ProductGrid>
      )
    default:
      return state satisfies never
  }
}
