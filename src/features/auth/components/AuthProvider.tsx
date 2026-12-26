import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { isAdminSession, loadSession, saveSession, type Session } from '@/lib/session'
import { requestSignIn, type SignInValues } from '../api/authApi'
import { AuthContext } from '../hooks/useAuth'
import { useSignOutWhenTokenEnds } from '../hooks/useSignOutWhenTokenEnds'

type AuthProviderProps = Readonly<{ children: ReactNode }>

/** Keeps the session and shares it with all the components inside. Read it with `useAuth`. */
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [session, setSession] = useState(loadSession)

  /** Saves first, so the next page already finds the token. */
  const changeSession = useCallback((newSession: Session | null) => {
    saveSession(newSession)
    setSession(newSession)
  }, [])

  const signIn = useCallback(
    async (values: SignInValues) => changeSession(await requestSignIn(values)),
    [changeSession],
  )

  const signOut = useCallback(() => changeSession(null), [changeSession])

  useSignOutWhenTokenEnds(session, signOut)

  const auth = useMemo(
    () => ({ isSignedIn: session !== null, isAdmin: isAdminSession(session), signIn, signOut }),
    [session, signIn, signOut],
  )

  return <AuthContext value={auth}>{children}</AuthContext>
}
