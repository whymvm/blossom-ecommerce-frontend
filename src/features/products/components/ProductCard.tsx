import { formatPrice } from '@/utils/format'
import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import { Heading } from '@/components/atoms/Heading'
import { Link } from '@/components/atoms/Link'
import { ProductImage } from '@/components/atoms/ProductImage'
import { Text } from '@/components/atoms/Text'

type ProductCardProps = Readonly<{
  name: string
  category: string
  price: number
  stock: number
  imageUrl?: string | null
  href: string
  quantityInCart?: number
  /** Without it, the card has no "Add to cart" button. */
  onAddToCart?: () => void
}>

export const ProductCard = (props: ProductCardProps) => {
  const { name, category, price, stock, imageUrl, href, quantityInCart = 0, onAddToCart } = props
  const isSoldOut = stock === 0

  return (
    <article className="relative flex flex-col gap-4 rounded-card border border-gray-200 bg-white p-4 transition-shadow hover:shadow-card">
      <ProductImage name={name} imageUrl={imageUrl} />
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex justify-between gap-2">
          <Text>{category}</Text>
          <output className="text-sm font-medium text-navy">{quantityInCart > 0 && `${quantityInCart} in cart`}</output>
        </div>
        <Heading level={3} size={4}>
          {/* The link covers the card, so all of it can be clicked. */}
          <Link
            href={href}
            className="outline-hidden after:absolute after:inset-0 after:rounded-card focus-visible:after:outline-2 focus-visible:after:outline-coral"
          >
            {name}
          </Link>
        </Heading>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold">{formatPrice(price)}</span>
        {isSoldOut && <Badge tone="danger">Out of stock</Badge>}
        {!isSoldOut && onAddToCart && (
          <Button
            variant="secondary"
            className="z-10"
            aria-label={`Add to cart: ${name}`}
            disabled={quantityInCart >= stock}
            onClick={onAddToCart}
          >
            Add to cart
          </Button>
        )}
      </div>
    </article>
  )
}
