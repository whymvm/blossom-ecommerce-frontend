import { useNavigate } from 'react-router'
import { Button } from '@/components/atoms/Button'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Alert } from '@/components/molecules/Alert'
import { EmptyState } from '@/components/molecules/EmptyState'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { CartDetail } from '@/features/cart/components/CartDetail'
import { useCart } from '@/features/cart/hooks/useCart'
import { usePlaceOrder } from '@/features/cart/hooks/usePlaceOrder'
import { countUnits } from '@/features/cart/utils/cart'
import { requestProducts } from '@/features/products/api/productsApi'
import { useLoad } from '@/hooks/useLoad'
import { AppHeader } from '../AppHeader'

const ALL_PRODUCTS = ''

const CartWithProducts = () => {
  const { isSignedIn } = useAuth()
  const navigate = useNavigate()
  const { state, retry } = useLoad(requestProducts, ALL_PRODUCTS)
  const { order, placeOrder } = usePlaceOrder({
    onPlaced: () => navigate('/orders', { state: { isOrderPlaced: true } }),
    onProductsChanged: retry,
  })

  /** After the sign in, the user comes back here. */
  const goToSignIn = () => navigate('/sign-in', { state: { from: '/cart' } })

  switch (state.status) {
    case 'loading':
      return (
        <>
          <output className="sr-only">Loading cart</output>
          <Skeleton className="h-60" />
          <Skeleton className="h-60" />
        </>
      )
    case 'error':
      return (
        <div className="col-span-full">
          <Alert
            action={
              <Button variant="secondary" onClick={retry}>
                Try again
              </Button>
            }
          >
            {state.error.message}
          </Alert>
        </div>
      )
    case 'success':
      return (
        <CartDetail
          products={state.data}
          order={order}
          isSignedIn={isSignedIn}
          onContinue={isSignedIn ? placeOrder : goToSignIn}
        />
      )
    default:
      return state satisfies never
  }
}

export const CartScreen = () => {
  const { cart } = useCart()

  if (countUnits(cart) === 0) {
    return (
      <ShopTemplate header={<AppHeader />} title="Cart">
        <EmptyState title="Your cart is empty" action={<Button href="/products">See products</Button>} />
      </ShopTemplate>
    )
  }

  return (
    <ShopTemplate header={<AppHeader />} title="Cart" layout="aside-right">
      <CartWithProducts />
    </ShopTemplate>
  )
}
