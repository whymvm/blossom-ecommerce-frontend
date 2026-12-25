import { formatPrice } from '@/utils/format'
import { Button } from '@/components/atoms/Button'
import { ProductImage } from '@/components/atoms/ProductImage'
import { Text } from '@/components/atoms/Text'
import { TextLink } from '@/components/atoms/TextLink'
import { QuantityPicker } from '@/components/molecules/QuantityPicker'

type CartItemProps = Readonly<{
  name: string
  unitPrice: number
  quantity: number
  stock: number
  href: string
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}>

export const CartItem = ({ name, unitPrice, quantity, stock, href, onQuantityChange, onRemove }: CartItemProps) => {
  return (
    <div className="flex gap-4 border-b border-gray-200 py-4">
      <ProductImage name={name} className="size-20 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3">
        <div className="min-w-32 flex-1">
          <TextLink href={href}>{name}</TextLink>
          <Text className="mt-1">{formatPrice(unitPrice)} each</Text>
        </div>
        <QuantityPicker label={name} value={quantity} max={stock} onChange={onQuantityChange} />
        <span className="min-w-20 text-right font-semibold">{formatPrice(unitPrice * quantity)}</span>
        <Button variant="plain" aria-label={`Remove ${name}`} onClick={onRemove}>
          Remove
        </Button>
      </div>
    </div>
  )
}
