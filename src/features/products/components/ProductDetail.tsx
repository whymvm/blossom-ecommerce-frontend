import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import { Heading } from '@/components/atoms/Heading'
import { ProductImage } from '@/components/atoms/ProductImage'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Text } from '@/components/atoms/Text'
import { Alert } from '@/components/molecules/Alert'
import { EmptyState } from '@/components/molecules/EmptyState'
import { useLoad } from '@/hooks/useLoad'
import type { ApiError } from '@/lib/apiClient'
import { formatPrice } from '@/utils/format'
import { requestProduct, type Product } from '../api/productsApi'
import { categoryLabels } from '../utils/categories'

const LoadingProduct = () => {
  return (
    <>
      <title>Product | Blossom</title>
      <Skeleton className="aspect-square" />
      <div>
        <output className="sr-only">Loading product</output>
        <Skeleton className="h-60" />
      </div>
    </>
  )
}

const ProductError = ({ error, onRetry }: Readonly<{ error: ApiError; onRetry: () => void }>) => {
  // The API answers BAD_REQUEST when the id in the link does not have the correct form.
  const isWrongLink = error.code === 'PRODUCT_NOT_FOUND' || error.code === 'BAD_REQUEST'

  return (
    <div className="col-span-full">
      <title>Product | Blossom</title>
      {isWrongLink ? (
        <EmptyState title="Product not found" action={<Button href="/products">See all products</Button>} />
      ) : (
        <Alert
          action={
            <Button variant="secondary" onClick={onRetry}>
              Try again
            </Button>
          }
        >
          {error.message}
        </Alert>
      )}
    </div>
  )
}

type CartProps = Readonly<{ quantityInCart: number; onAddToCart: () => void }>

type ProductInformationProps = CartProps & Readonly<{ product: Product }>

const ProductInformation = ({ product, quantityInCart, onAddToCart }: ProductInformationProps) => {
  const { name, description, price, category, stock, imageUrl } = product

  return (
    <>
      <title>{`${name} | Blossom`}</title>
      <ProductImage name={name} imageUrl={imageUrl} />
      <div className="flex flex-col items-start gap-4">
        <Badge>{categoryLabels[category]}</Badge>
        <Heading size={2}>{name}</Heading>
        <span className="text-base font-semibold">{formatPrice(price)}</span>
        <Text size="base">{description}</Text>
        {stock === 0 ? <Badge tone="danger">Out of stock</Badge> : <Badge tone="success">{`${stock} in stock`}</Badge>}
        {stock > 0 && (
          <div className="flex items-center gap-4">
            <Button aria-label={`Add to cart: ${name}`} disabled={quantityInCart >= stock} onClick={onAddToCart}>
              Add to cart
            </Button>
            <output className="text-sm font-medium text-navy">
              {quantityInCart > 0 && `${quantityInCart} in cart`}
            </output>
          </div>
        )}
      </div>
    </>
  )
}

type ProductDetailProps = CartProps &
  Readonly<{
    /** Use it also as the `key`. */
    id: string
  }>

/** Fills the two columns of the `half` layout. */
export const ProductDetail = ({ id, ...cartProps }: ProductDetailProps) => {
  const { state, retry } = useLoad(requestProduct, id)

  switch (state.status) {
    case 'loading':
      return <LoadingProduct />
    case 'error':
      return <ProductError error={state.error} onRetry={retry} />
    case 'success':
      return <ProductInformation product={state.data} {...cartProps} />
    default:
      return state satisfies never
  }
}
