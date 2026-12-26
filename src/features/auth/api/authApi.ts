import { ApiError, request } from '@/lib/apiClient'
import { isSession } from '@/lib/session'

export type SignInValues = { email: string; password: string }
export type SignUpValues = SignInValues & { name: string }

export const requestSignUp = (values: SignUpValues) => {
  return request<void>('/auth/sign-up', { method: 'POST', body: values })
}

export const requestSignIn = async (values: SignInValues) => {
  const data = await request<unknown>('/auth/sign-in', { method: 'POST', body: values })

  if (!isSession(data)) throw new ApiError({ detail: 'Something went wrong. Try again in a few minutes.' })

  return data
}
