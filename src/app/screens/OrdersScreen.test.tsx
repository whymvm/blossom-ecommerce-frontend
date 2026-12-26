import { screen, within } from '@testing-library/react'
import { saveCart } from '@/features/cart/utils/savedCart'
import { saveSession } from '@/lib/session'
import { answer, fakeApi, newSession, sentRequests } from '@/testing/fakeApi'
import { paidOrder, pendingOrder } from '@/testing/orders'
import { lamp } from '@/testing/products'
import { renderApp } from '@/testing/renderApp'

test('shows the orders of the user, in the order of the API', async () => {
  saveSession(newSession())
  const fetch = fakeApi(answer(200, [paidOrder, pendingOrder]))
  renderApp('/orders')

  expect(screen.getByRole('status')).toHaveTextContent('Loading orders')
  const [first, second, ...others] = await screen.findAllByRole('article')
  expect(others).toHaveLength(0)

  expect(within(first).getByRole('heading', { name: 'Dec 20, 2026' })).toBeInTheDocument()
  expect(within(first).getByText('Paid')).toBeInTheDocument()
  expect(within(first).getByText('2 × Desk lamp')).toBeInTheDocument()
  expect(within(first).getByText('$79.80')).toBeInTheDocument()
  expect(within(first).getByText('1 × Coffee mug')).toBeInTheDocument()
  expect(within(first).getByText('$89.80')).toBeInTheDocument()

  expect(within(second).getByRole('heading', { name: 'Dec 10, 2026' })).toBeInTheDocument()
  expect(within(second).getByText('Pending')).toBeInTheDocument()

  expect(sentRequests(fetch)[0]).toMatchObject({ path: '/api/v1/orders', authorization: 'Bearer token-1' })
})

test('a user with no orders gets a link to the products', async () => {
  saveSession(newSession())
  fakeApi(answer(200, []))
  renderApp('/orders')

  expect(await screen.findByRole('heading', { name: 'You have no orders yet' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'See products' })).toHaveAttribute('href', '/products')
})

test('an error has a button to try again', async () => {
  saveSession(newSession())
  fakeApi(new TypeError('Failed to fetch'), answer(200, [paidOrder]))
  const { user } = renderApp('/orders')

  expect(await screen.findByRole('alert')).toHaveTextContent('We cannot connect to the server')
  await user.click(screen.getByRole('button', { name: 'Try again' }))

  expect(await screen.findByRole('article')).toBeInTheDocument()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test.each([
  ['is not a list', {}],
  ['has an unknown status', [{ ...paidOrder, status: 'LOST' }]],
  ['has a wrong date', [{ ...paidOrder, createdAt: 'yesterday' }]],
  ['has a product with no name', [{ ...paidOrder, items: [{ productId: 'lamp-1', quantity: 1, subtotal: 39.9 }] }]],
])('shows an error when the answer %s', async (_, data) => {
  saveSession(newSession())
  fakeApi(answer(200, data))
  renderApp('/orders')

  expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong')
})

test('after a new order, the user sees the "Thank you" message and the order', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 2 }, orderKey: null })
  fakeApi(answer(200, [lamp]), answer(201, {}), answer(200, [paidOrder]))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))

  expect(await screen.findByRole('article')).toHaveTextContent('2 × Desk lamp')
  expect(screen.getByText('Thank you. We have your order.')).toBeInTheDocument()
})
