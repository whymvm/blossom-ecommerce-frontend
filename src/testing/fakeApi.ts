import type { Session } from '@/lib/session'

const ONE_HOUR = 60 * 60 * 1000

export const newSession = (timeLeft = ONE_HOUR): Session => {
  return { accessToken: 'token-1', tokenType: 'Bearer', expiresAt: new Date(Date.now() + timeLeft).toISOString() }
}

export const answer = (status: number, body: unknown) => new Response(JSON.stringify(body), { status })

/** Replaces the network: each call gets the next answer. */
export const fakeApi = (...answers: (Response | Error)[]) => {
  const fetch = vi.spyOn(globalThis, 'fetch')

  answers.forEach((next) => {
    if (next instanceof Error) {
      fetch.mockRejectedValueOnce(next)
    } else {
      fetch.mockResolvedValueOnce(next)
    }
  })

  return fetch
}

/** The requests that the application sent, in order. */
export const sentRequests = (fetch: ReturnType<typeof fakeApi>) => {
  return fetch.mock.calls.map(([path, options]) => ({
    path,
    authorization: new Headers(options?.headers).get('Authorization'),
    idempotencyKey: new Headers(options?.headers).get('Idempotency-Key'),
    body: options?.body ? JSON.parse(String(options.body)) : null,
  }))
}
