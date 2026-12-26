import { useParams } from 'react-router'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { useCart } from '@/features/cart/hooks/useCart'
import { ProductDetail } from '@/features/products/components/ProductDetail'
import { AppHeader } from '../AppHeader'

export const ProductScreen = () => {
  const { id = '' } = useParams()
  const { cart, dispatch } = useCart()

  return (
    <ShopTemplate header={<AppHeader />} layout="half">
      <ProductDetail
        key={id}
        id={id}
        quantityInCart={cart[id] ?? 0}
        onAddToCart={() => dispatch({ type: 'add', productId: id })}
      />
    </ShopTemplate>
  )
}
