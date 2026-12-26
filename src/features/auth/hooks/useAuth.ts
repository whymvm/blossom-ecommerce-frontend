import { createContext, useContext } from 'react'
import type { SignInValues } from '../api/authApi'

type Auth = {
  isSignedIn: boolean
  /** Only to show or hide things. The API checks the role in each request. */
  isAdmin: boolean
  signIn: (values: SignInValues) => Promise<void>
  signOut: () => void
}

export const AuthContext = createContext<Auth | null>(null)

export const useAuth = () => {
  const auth = useContext(AuthContext)

  if (!auth) throw new Error('useAuth needs an AuthProvider above it')

  return auth
}
