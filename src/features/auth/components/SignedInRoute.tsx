import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'

/** For the pages that need a user. It remembers the page, to come back after the sign in. */
export const SignedInRoute = () => {
  const { isSignedIn } = useAuth()
  const { pathname, search } = useLocation()

  return isSignedIn ? <Outlet /> : <Navigate to="/sign-in" replace state={{ from: pathname + search }} />
}
