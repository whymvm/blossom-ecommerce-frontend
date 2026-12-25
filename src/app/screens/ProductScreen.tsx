import { useParams } from 'react-router'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { ProductDetail } from '@/features/products/components/ProductDetail'
import { AppHeader } from '../AppHeader'

export const ProductScreen = () => {
  const { id = '' } = useParams()

  return (
    <ShopTemplate header={<AppHeader />} layout="half">
      <ProductDetail key={id} id={id} />
    </ShopTemplate>
  )
}
