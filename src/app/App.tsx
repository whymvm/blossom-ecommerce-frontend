import type { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { AuthProvider } from '@/features/auth/components/AuthProvider'
import { CartProvider } from '@/features/cart/components/CartProvider'

type AppProps = Readonly<{ router: ReturnType<typeof createBrowserRouter> }>

export const App = ({ router }: AppProps) => {
  return (
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  )
}
