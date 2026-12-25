import { Navigate, type RouteObject } from 'react-router'
import { SignedInRoute } from '@/features/auth/components/SignedInRoute'
import { SignedOutRoute } from '@/features/auth/components/SignedOutRoute'
import { OrdersScreen } from './screens/OrdersScreen'
import { ProductsScreen } from './screens/ProductsScreen'
import { SignInScreen } from './screens/SignInScreen'
import { SignUpScreen } from './screens/SignUpScreen'

export const routes: RouteObject[] = [
  { path: '/products', Component: ProductsScreen },
  {
    Component: SignedOutRoute,
    children: [
      { path: '/sign-in', Component: SignInScreen },
      { path: '/sign-up', Component: SignUpScreen },
    ],
  },
  {
    Component: SignedInRoute,
    children: [{ path: '/orders', Component: OrdersScreen }],
  },
  { path: '*', element: <Navigate to="/products" replace /> },
]
