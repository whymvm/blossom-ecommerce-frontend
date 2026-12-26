import { Navigate, type RouteObject } from 'react-router'
import { SignedInRoute } from '@/features/auth/components/SignedInRoute'
import { SignedOutRoute } from '@/features/auth/components/SignedOutRoute'
import { RootLayout } from './RootLayout'
import { CartScreen } from './screens/CartScreen'
import { OrdersScreen } from './screens/OrdersScreen'
import { ProductScreen } from './screens/ProductScreen'
import { ProductsScreen } from './screens/ProductsScreen'
import { SignInScreen } from './screens/SignInScreen'
import { SignUpScreen } from './screens/SignUpScreen'

export const routes: RouteObject[] = [
  {
    Component: RootLayout,
    children: [
      { path: '/products', Component: ProductsScreen },
      { path: '/products/:id', Component: ProductScreen },
      { path: '/cart', Component: CartScreen },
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
    ],
  },
]
