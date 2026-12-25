import { act, screen } from '@testing-library/react'
import { request } from '@/lib/apiClient'
import { loadSession, saveSession } from '@/lib/session'
import { answer, fakeApi, newSession, sentRequests } from '@/testing/fakeApi'
import { renderApp } from '@/testing/renderApp'

test('a user with no session goes to sign in, and then back to the page', async () => {
  fakeApi(answer(200, newSession()))
  const { user } = renderApp('/orders')

  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Password'), 'a good password')
  await user.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(await screen.findByRole('heading', { name: 'Orders' })).toBeInTheDocument()
})

test('sign up also remembers the page that the user wanted', async () => {
  fakeApi(answer(201, {}), answer(200, newSession()))
  const { user } = renderApp('/orders')

  await user.click(screen.getByRole('link', { name: 'Sign up' }))
  await user.type(screen.getByLabelText('Name'), 'Ana')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Password'), 'a good password')
  await user.click(screen.getByRole('button', { name: 'Sign up' }))

  expect(await screen.findByRole('heading', { name: 'Orders' })).toBeInTheDocument()
})

test('each page has its own title', async () => {
  const { user } = renderApp('/products')
  expect(document.title).toBe('Products | Blossom')

  await user.click(screen.getByRole('link', { name: 'Sign in' }))

  expect(document.title).toBe('Sign in | Blossom')
})

test('the user stays signed in after a refresh', () => {
  saveSession(newSession())
  renderApp('/orders')

  expect(screen.getByRole('heading', { name: 'Orders' })).toBeInTheDocument()
})

test('a signed-in user cannot open sign in', () => {
  saveSession(newSession())
  renderApp('/sign-in')

  expect(screen.getByRole('heading', { name: 'Products' })).toBeInTheDocument()
})

test('sign out deletes the token and closes the protected page', async () => {
  saveSession(newSession())
  const { user } = renderApp('/orders')

  await user.click(screen.getByRole('button', { name: 'Sign out' }))

  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  expect(sessionStorage).toHaveLength(0)
})

test('an old token does not open a protected page', () => {
  saveSession(newSession(-1))
  renderApp('/orders')

  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
})

test.each([
  ['broken JSON', '{broken'],
  ['an empty object', '{}'],
  ['only a token', '{"accessToken":"token-1"}'],
  ['a wrong date', '{"accessToken":"token-1","tokenType":"Bearer","expiresAt":"soon"}'],
])('saved data with %s does not open a protected page', (_, saved) => {
  sessionStorage.setItem('session', saved)
  renderApp('/orders')

  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
})

test('the user goes to sign in when the token ends', () => {
  vi.useFakeTimers()
  saveSession(newSession(1000))
  renderApp('/orders')
  expect(screen.getByRole('heading', { name: 'Orders' })).toBeInTheDocument()

  act(() => vi.advanceTimersByTime(1000))

  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  expect(loadSession()).toBeNull()
})

test('the user goes to sign in when the API rejects the token', async () => {
  fakeApi(answer(401, { code: 'UNAUTHORIZED', detail: 'Sign in to use this resource' }))
  saveSession(newSession())
  renderApp('/orders')

  await act(() => expect(request('/orders', { needsToken: true })).rejects.toThrow('Sign in to use this resource'))

  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
})

test('the token goes only to the endpoints that need it', async () => {
  const fetch = fakeApi(answer(200, {}), answer(200, {}))
  saveSession(newSession())

  await request('/orders', { needsToken: true })
  await request('/products')

  const [protectedRequest, openRequest] = sentRequests(fetch)
  expect(protectedRequest.authorization).toBe('Bearer token-1')
  expect(openRequest.authorization).toBeNull()
})
