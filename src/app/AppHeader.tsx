import { Header } from '@/components/organisms/Header'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useCart } from '@/features/cart/hooks/useCart'
import { countUnits } from '@/features/cart/utils/cart'

/** Connects the header to the session and the cart. */
export const AppHeader = () => {
  const { isSignedIn, signOut } = useAuth()
  const { cart } = useCart()

  return <Header cartCount={countUnits(cart)} isSignedIn={isSignedIn} onSignOut={signOut} />
}
