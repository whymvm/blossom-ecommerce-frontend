/** The answer of the API to a sign in. */
export type Session = Readonly<{
  accessToken: string
  tokenType: string
  expiresAt: string
}>

const KEY = 'session'

/** Checks data from outside, because TypeScript only checks our own code. */
export const isSession = (data: unknown): data is Session =>
  typeof data === 'object' &&
  data !== null &&
  'accessToken' in data &&
  typeof data.accessToken === 'string' &&
  'tokenType' in data &&
  typeof data.tokenType === 'string' &&
  'expiresAt' in data &&
  typeof data.expiresAt === 'string' &&
  !Number.isNaN(Date.parse(data.expiresAt))

const readSavedData = (): unknown => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

const hasEnded = (session: Session) => Date.parse(session.expiresAt) <= Date.now()

export const loadSession = (): Session | null => {
  const data = readSavedData()

  return isSession(data) && !hasEnded(data) ? data : null
}

export const saveSession = (session: Session | null) => {
  if (session) {
    sessionStorage.setItem(KEY, JSON.stringify(session))
  } else {
    sessionStorage.removeItem(KEY)
  }
}
