import { useEffect } from 'react'
import { TOKEN_REJECTED } from '@/lib/apiClient'
import type { Session } from '@/lib/session'

/** The token ends when its time is over, or when the API does not accept it. */
export const useSignOutWhenTokenEnds = (session: Session | null, signOut: () => void) => {
  useEffect(() => {
    if (!session) return

    const timeLeft = Date.parse(session.expiresAt) - Date.now()
    const timer = setTimeout(signOut, timeLeft)

    return () => clearTimeout(timer)
  }, [session, signOut])

  useEffect(() => {
    window.addEventListener(TOKEN_REJECTED, signOut)

    return () => window.removeEventListener(TOKEN_REJECTED, signOut)
  }, [signOut])
}
