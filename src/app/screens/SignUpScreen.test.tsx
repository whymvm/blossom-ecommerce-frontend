import { screen } from '@testing-library/react'
import { answer, fakeApi, newSession, sentRequests } from '@/testing/fakeApi'
import { renderApp } from '@/testing/renderApp'

const validValues = { name: 'Ana', email: 'ana@example.com', password: 'a good password' }

const signUp = async (values: Partial<typeof validValues> = {}) => {
  const { name, email, password } = { ...validValues, ...values }
  const { user } = renderApp('/sign-up')
  await user.type(screen.getByLabelText('Name'), name)
  await user.type(screen.getByLabelText('Email'), email)
  await user.type(screen.getByLabelText('Password'), password)
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
}

test('a new user signs up and is signed in', async () => {
  const fetch = fakeApi(answer(201, {}), answer(200, newSession()))

  await signUp()

  expect(await screen.findByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  expect(sentRequests(fetch).slice(0, 2)).toMatchObject([
    { path: '/api/v1/auth/sign-up', body: validValues },
    { path: '/api/v1/auth/sign-in', body: { email: validValues.email, password: validValues.password } },
  ])
})

test.each([
  ['Name', { name: ' ' }, 'Write your name'],
  ['Name', { name: 'a'.repeat(256) }, 'Use 255 characters or less'],
  ['Email', { email: ' ' }, 'Write your email'],
  ['Email', { email: 'ana@example' }, 'Write a valid email'],
  ['Password', { password: ' ' }, 'Use 8 characters or more'],
  ['Password', { password: 'short' }, 'Use 8 characters or more'],
  ['Password', { password: 'ñ'.repeat(37) }, 'This password is too long'],
])('%s: %o is not valid', async (label, values, message) => {
  const fetch = fakeApi()

  await signUp(values)

  expect(await screen.findByText(message)).toBeInTheDocument()
  expect(screen.getByLabelText(label)).toBeInvalid()
  expect(fetch).not.toHaveBeenCalled()
})

test('an email already in use shows the error next to the email', async () => {
  fakeApi(answer(409, { code: 'EMAIL_ALREADY_IN_USE', detail: 'This email is already in use' }))

  await signUp()

  expect(await screen.findByText('This email is already in use')).toBeInTheDocument()
  expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('This email is already in use')
  expect(screen.getByLabelText('Email')).toHaveFocus()
})

test('each field error of the API shows next to its field', async () => {
  const errors = { name: 'name is not valid', password: 'password is too long' }
  fakeApi(answer(400, { code: 'INVALID_FIELD', detail: 'Some fields are not valid', errors }))

  await signUp()

  expect(await screen.findByText('name is not valid')).toBeInTheDocument()
  expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('name is not valid')
  expect(screen.getByLabelText('Password')).toHaveAccessibleDescription('password is too long')
})

test('when only the automatic sign in fails, the message says that the account is ready', async () => {
  fakeApi(answer(201, {}), new TypeError('Failed to fetch'))

  await signUp()

  expect(await screen.findByRole('alert')).toHaveTextContent('Your account is ready. Go to sign in.')
})

test('the button shows that the form is loading', async () => {
  fakeApi().mockReturnValueOnce(new Promise(() => {}))

  await signUp()

  const button = screen.getByRole('button', { name: 'Sign up' })
  expect(button).toBeDisabled()
  expect(button).toHaveAttribute('aria-busy', 'true')
})

test('an error of a field that the form does not have shows above the form', async () => {
  const errors = { email: 'email is not valid', phone: 'phone is required' }
  fakeApi(answer(400, { code: 'INVALID_FIELD', detail: 'Some fields are not valid', errors }))

  await signUp()

  expect(await screen.findByRole('alert')).toHaveTextContent('Some fields are not valid')
  expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('email is not valid')
})
