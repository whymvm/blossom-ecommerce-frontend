import { Navigate, type RouteObject } from 'react-router'
import { AdminRoute } from '@/features/auth/components/AdminRoute'
import { SignedInRoute } from '@/features/auth/components/SignedInRoute'
import { SignedOutRoute } from '@/features/auth/components/SignedOutRoute'
import { RootLayout } from './RootLayout'
import { AddProductScreen } from './screens/AddProductScreen'
import { AdminProductsScreen } from './screens/AdminProductsScreen'
import { CartScreen } from './screens/CartScreen'
import { EditProductScreen } from './screens/EditProductScreen'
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
        children: [
          { path: '/orders', Component: OrdersScreen },
          {
            Component: AdminRoute,
            children: [
              { path: '/admin/products', Component: AdminProductsScreen },
              { path: '/admin/products/new', Component: AddProductScreen },
              { path: '/admin/products/:id', Component: EditProductScreen },
            ],
          },
        ],
      },
      { path: '*', element: <Navigate to="/products" replace /> },
    ],
  },
]
