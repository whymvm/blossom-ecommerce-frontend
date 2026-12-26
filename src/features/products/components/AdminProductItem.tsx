import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import { Heading } from '@/components/atoms/Heading'
import { ProductImage } from '@/components/atoms/ProductImage'
import { Text } from '@/components/atoms/Text'
import { formatPrice } from '@/utils/format'
import type { Product } from '../api/productsApi'
import { categoryLabels } from '../utils/categories'

type AdminProductItemProps = Readonly<{ product: Product; onDelete: () => void }>

export const AdminProductItem = ({ product, onDelete }: AdminProductItemProps) => {
  const { id, name, category, price, stock, imageUrl } = product

  return (
    <article className="flex gap-4 border-b border-gray-200 py-4">
      <ProductImage name={name} imageUrl={imageUrl} className="size-20 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-40 flex-1 flex-col items-start gap-1">
          <Heading level={2} size={4} className="wrap-anywhere">
            {name}
          </Heading>
          <Text>{categoryLabels[category]}</Text>
          {stock === 0 ? <Badge tone="danger">Out of stock</Badge> : <Text>{`${stock} in stock`}</Text>}
        </div>
        <span className="min-w-20 font-semibold sm:text-right">{formatPrice(price)}</span>
        <div className="flex gap-2">
          <Button href={`/admin/products/${id}`} variant="secondary" aria-label={`Edit ${name}`}>
            Edit
          </Button>
          <Button variant="plain" aria-label={`Delete ${name}`} onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>
    </article>
  )
}
