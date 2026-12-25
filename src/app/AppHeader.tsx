import { Header } from '@/components/organisms/Header'
import { useAuth } from '@/features/auth/hooks/useAuth'

/** Connects the header to the session. */
export const AppHeader = () => {
  const { isSignedIn, signOut } = useAuth()

  return <Header cartCount={0} isSignedIn={isSignedIn} onSignOut={signOut} />
}
