import type { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { AuthProvider } from '@/features/auth/components/AuthProvider'

type AppProps = Readonly<{ router: ReturnType<typeof createBrowserRouter> }>

export const App = ({ router }: AppProps) => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
