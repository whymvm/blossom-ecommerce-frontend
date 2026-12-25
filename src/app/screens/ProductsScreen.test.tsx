import { act, screen, waitFor } from '@testing-library/react'
import { saveSession } from '@/lib/session'
import { answer, fakeApi, newSession, sentRequests } from '@/testing/fakeApi'
import { lamp, shoes } from '@/testing/products'
import { renderApp } from '@/testing/renderApp'

test('shows the products, with a link to each one', async () => {
  fakeApi(answer(200, [lamp, shoes]))
  renderApp('/products')

  expect(screen.getByRole('status')).toHaveTextContent('Loading products')
  expect(await screen.findByRole('link', { name: 'Desk lamp' })).toHaveAttribute('href', '/products/lamp-1')
  expect(screen.getByRole('img', { name: 'Desk lamp' })).toHaveAttribute('src', '/images/products/desk-lamp.webp')
  expect(screen.getByText('$39.90')).toBeInTheDocument()
  expect(screen.getByText('Out of stock')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument()
})

test('a search goes to the URL and to the API, without the empty filters', async () => {
  const fetch = fakeApi(answer(200, [lamp, shoes]), answer(200, [lamp]))
  const { user, router } = renderApp('/products')

  await user.type(screen.getByLabelText('Name'), 'lamp')
  await user.selectOptions(screen.getByLabelText('Category'), 'Home')
  await user.type(screen.getByLabelText('Max price'), '50')
  await user.click(screen.getByRole('button', { name: 'Search' }))

  await waitFor(() => expect(screen.queryByText('Running shoes')).not.toBeInTheDocument())
  expect(await screen.findByText('Desk lamp')).toBeInTheDocument()
  expect(router.state.location.search).toBe('?name=lamp&category=HOME&maxPrice=50')
  expect(sentRequests(fetch).map(({ path }) => path)).toEqual([
    '/api/v1/products?',
    '/api/v1/products?name=lamp&category=HOME&maxPrice=50',
  ])
})

test('the filters of a shared link are in the form and in the request', async () => {
  const fetch = fakeApi(answer(200, [lamp]))
  renderApp('/products?name=lamp&category=HOME&minPrice=5&maxPrice=50')

  expect(await screen.findByText('Desk lamp')).toBeInTheDocument()
  expect(screen.getByLabelText('Name')).toHaveValue('lamp')
  expect(screen.getByLabelText('Category')).toHaveValue('HOME')
  expect(screen.getByLabelText('Min price')).toHaveValue(5)
  expect(screen.getByLabelText('Max price')).toHaveValue(50)
  expect(sentRequests(fetch)[0].path).toBe('/api/v1/products?name=lamp&category=HOME&minPrice=5&maxPrice=50')
})

test('the back button brings back the old filters and products', async () => {
  fakeApi(answer(200, [shoes]), answer(200, [lamp]), answer(200, [shoes]))
  const { user, router } = renderApp('/products?name=shoes')
  await screen.findByText('Running shoes')
  await user.clear(screen.getByLabelText('Name'))
  await user.type(screen.getByLabelText('Name'), 'lamp{Enter}')
  await screen.findByText('Desk lamp')

  await act(() => router.navigate(-1))

  expect(await screen.findByText('Running shoes')).toBeInTheDocument()
  expect(screen.getByLabelText('Name')).toHaveValue('shoes')
})

test('an old answer that arrives late is ignored', async () => {
  let sendOldAnswer: (response: Response) => void = () => {}
  const oldAnswer = new Promise<Response>((resolve) => {
    sendOldAnswer = resolve
  })
  fakeApi().mockReturnValueOnce(oldAnswer).mockResolvedValueOnce(answer(200, [lamp]))
  const { user } = renderApp('/products')

  await user.type(screen.getByLabelText('Name'), 'lamp{Enter}')
  await screen.findByText('Desk lamp')
  await act(async () => sendOldAnswer(answer(200, [shoes])))

  expect(screen.getByText('Desk lamp')).toBeInTheDocument()
  expect(screen.queryByText('Running shoes')).not.toBeInTheDocument()
})

test('says when no product has the filters', async () => {
  fakeApi(answer(200, []))
  renderApp('/products?name=car')

  expect(await screen.findByRole('heading', { name: 'No products found' })).toBeInTheDocument()
})

test('an error has a button to try again', async () => {
  fakeApi(new TypeError('Failed to fetch'), answer(200, [lamp]))
  const { user } = renderApp('/products')

  expect(await screen.findByRole('alert')).toHaveTextContent('We cannot connect to the server')
  await user.click(screen.getByRole('button', { name: 'Try again' }))

  expect(await screen.findByText('Desk lamp')).toBeInTheDocument()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test('a link with a wrong filter shows a clear error', async () => {
  fakeApi(answer(400, { code: 'INVALID_FIELD', detail: 'Some fields are not valid', errors: { category: 'wrong' } }))
  renderApp('/products?category=TOYS')

  expect(await screen.findByRole('alert')).toHaveTextContent('Some filters in the link are not valid')
  expect(screen.queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument()
})

test.each([
  ['is not a list', {}],
  ['has an unknown category', [{ ...lamp, category: 'TOYS' }]],
  ['has a wrong image', [{ ...lamp, imageUrl: 5 }]],
])('shows an error when the answer %s', async (_, data) => {
  fakeApi(answer(200, data))
  renderApp('/products')

  expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong')
})

test('works with an API that does not send the image', async () => {
  fakeApi(answer(200, [{ ...lamp, imageUrl: undefined }]))
  renderApp('/products')

  expect(await screen.findByRole('link', { name: 'Desk lamp' })).toBeInTheDocument()
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
})

test('a signed-in user sees the products, and the token is not sent', async () => {
  saveSession(newSession())
  const fetch = fakeApi(answer(200, [lamp]))
  renderApp('/products')

  expect(await screen.findByText('Desk lamp')).toBeInTheDocument()
  expect(sentRequests(fetch)[0].authorization).toBeNull()
})
