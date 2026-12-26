import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth'

/** For the admin pages. Put it inside a `SignedInRoute`. The API also checks the role in each request. */
export const AdminRoute = () => {
  const { isAdmin } = useAuth()

  return isAdmin ? <Outlet /> : <Navigate to="/products" replace />
}
