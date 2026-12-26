import { loadSession } from './session'

const NO_ANSWER = 'We cannot connect to the server. Try again in a few minutes.'

/** The browser event that says that the API did not accept the token. */
export const TOKEN_REJECTED = 'token-rejected'

/** The error codes that the app uses. The API has more, and those show only their message. */
const ERROR_CODES = [
  'BAD_REQUEST',
  'INVALID_FIELD',
  'INVALID_CREDENTIALS',
  'UNAUTHORIZED',
  'EMAIL_ALREADY_IN_USE',
  'PRODUCT_NOT_FOUND',
  'PRODUCT_IN_USE',
  'INSUFFICIENT_STOCK',
  'VERSION_CONFLICT',
  'DUPLICATE_ORDER',
  'IDEMPOTENCY_KEY_REUSED',
] as const

export type ErrorCode = (typeof ERROR_CODES)[number]

/** The error body of the API (problem JSON). */
type Problem = { code?: string; detail?: string; errors?: Record<string, string> }

export class ApiError extends Error {
  readonly code?: ErrorCode
  /** One message for each field that is not valid. */
  readonly fields: Record<string, string>

  /** With no answer from the API, there is no problem to read. */
  constructor(problem: Problem | null) {
    super(problem?.detail ?? NO_ANSWER)
    this.code = ERROR_CODES.find((code) => code === problem?.code)
    this.fields = problem?.errors ?? {}
  }
}

/** For an answer that does not have the data that the app needs. */
export const createWrongDataError = () =>
  new ApiError({ detail: 'Something went wrong. Try again in a few minutes.' })

/** A GET has no body: the browser does not accept it. Only a POST needs a key: to repeat the others is safe. */
type RequestOptions = (
  | { method?: 'GET'; body?: never; idempotencyKey?: never }
  | { method: 'POST'; body: unknown; idempotencyKey?: string }
  | { method: 'PUT'; body: unknown; idempotencyKey?: never }
  | { method: 'DELETE'; body?: never; idempotencyKey?: never }
) & {
  /** The API answers 401 to an old token, even on the open paths. So send it only when the path needs it. */
  needsToken?: boolean
}

const createHeaders = ({ needsToken, idempotencyKey }: RequestOptions) => {
  const headers = new Headers({ 'Content-Type': 'application/json' })
  const session = needsToken ? loadSession() : null

  if (session) {
    headers.set('Authorization', `${session.tokenType} ${session.accessToken}`)
  }

  if (idempotencyKey) {
    headers.set('Idempotency-Key', idempotencyKey)
  }

  return headers
}

const send = async (path: string, options: RequestOptions) => {
  try {
    return await fetch(`/api/v1${path}`, {
      method: options.method ?? 'GET',
      headers: createHeaders(options),
      body: JSON.stringify(options.body),
    })
  } catch {
    throw new ApiError(null)
  }
}

/** The only function that calls the API. It returns the data, or throws an `ApiError`. */
export const request = async <Data>(path: string, options: RequestOptions = {}): Promise<Data> => {
  const response = await send(path, options)
  const data = await response.json().catch(() => null)

  if (response.ok) return data

  const error = new ApiError(data)

  if (error.code === 'UNAUTHORIZED') {
    window.dispatchEvent(new Event(TOKEN_REJECTED))
  }

  throw error
}
