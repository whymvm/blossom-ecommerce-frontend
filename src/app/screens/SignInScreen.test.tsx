import { screen } from '@testing-library/react'
import { loadSession } from '@/lib/session'
import { answer, fakeApi, newSession, sentRequests } from '@/testing/fakeApi'
import { renderApp } from '@/testing/renderApp'

const signIn = async () => {
  const { user } = renderApp('/sign-in')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Password'), 'a good password')
  await user.click(screen.getByRole('button', { name: 'Sign in' }))
}

test('a user signs in and the token is saved', async () => {
  const session = newSession()
  const fetch = fakeApi(answer(200, session), answer(200, []))

  await signIn()

  expect(await screen.findByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  expect(loadSession()).toEqual(session)
  expect(sentRequests(fetch)[0]).toEqual({
    path: '/api/v1/auth/sign-in',
    method: 'POST',
    authorization: null,
    idempotencyKey: null,
    body: { email: 'ana@example.com', password: 'a good password' },
  })
})

test('the email and the password are required', async () => {
  const fetch = fakeApi()
  const { user } = renderApp('/sign-in')

  await user.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(await screen.findByText('Write your email')).toBeInTheDocument()
  expect(screen.getByText('Write your password')).toBeInTheDocument()
  expect(fetch).not.toHaveBeenCalled()
})

test('a wrong password shows the error and stays on the page', async () => {
  fakeApi(answer(401, { code: 'INVALID_CREDENTIALS', detail: 'The email or password is wrong' }))

  await signIn()

  expect(await screen.findByRole('alert')).toHaveTextContent('The email or password is wrong')
  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
})

test.each([
  ['there is no network', new TypeError('Failed to fetch')],
  ['the proxy cannot find the API', new Response('', { status: 500 })],
])('shows a clear message when %s', async (_, failure) => {
  fakeApi(failure)

  await signIn()

  expect(await screen.findByRole('alert')).toHaveTextContent('We cannot connect to the server')
})

test('the button shows that the form is loading', async () => {
  fakeApi().mockReturnValueOnce(new Promise(() => {}))

  await signIn()

  const button = screen.getByRole('button', { name: 'Sign in' })
  expect(button).toBeDisabled()
  expect(button).toHaveAttribute('aria-busy', 'true')
})

test('a sign in answer with no token shows an error', async () => {
  fakeApi(answer(200, {}))

  await signIn()

  expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong')
  expect(loadSession()).toBeNull()
})
