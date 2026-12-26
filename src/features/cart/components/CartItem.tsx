import { formatPrice } from '@/utils/format'
import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import { ProductImage } from '@/components/atoms/ProductImage'
import { Text } from '@/components/atoms/Text'
import { TextLink } from '@/components/atoms/TextLink'
import { QuantityPicker } from '@/components/molecules/QuantityPicker'

type CartItemProps = Readonly<{
  name: string
  imageUrl?: string | null
  unitPrice: number
  quantity: number
  /** It can be less than the quantity, when other people bought the product after it went to the cart. */
  stock: number
  href: string
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}>

export const CartItem = (props: CartItemProps) => {
  const { name, imageUrl, unitPrice, quantity, stock, href, onQuantityChange, onRemove } = props
  const isSoldOut = stock === 0

  return (
    <div className="flex gap-4 border-b border-gray-200 py-4">
      <ProductImage name={name} imageUrl={imageUrl} className="size-20 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-32 flex-1 flex-col items-start gap-1">
          <TextLink href={href}>{name}</TextLink>
          <Text>{formatPrice(unitPrice)} each</Text>
          {isSoldOut && <Badge tone="danger">Out of stock</Badge>}
          {!isSoldOut && quantity > stock && <Badge tone="danger">{`Only ${stock} in stock`}</Badge>}
        </div>
        {!isSoldOut && (
          <QuantityPicker
            label={name}
            value={quantity}
            max={stock}
            onChange={(newQuantity) => onQuantityChange(Math.min(newQuantity, stock))}
          />
        )}
        <span className="min-w-20 text-right font-semibold">{formatPrice(unitPrice * quantity)}</span>
        <Button variant="plain" aria-label={`Remove ${name}`} onClick={onRemove}>
          Remove
        </Button>
      </div>
    </div>
  )
}
