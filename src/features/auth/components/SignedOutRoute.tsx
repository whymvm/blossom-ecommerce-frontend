import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'

/** For sign in and sign up. When the user has signed in, it goes to the page that they wanted. */
export const SignedOutRoute = () => {
  const { isSignedIn } = useAuth()
  const { state } = useLocation()

  return isSignedIn ? <Navigate to={state?.from ?? '/'} replace /> : <Outlet />
}
