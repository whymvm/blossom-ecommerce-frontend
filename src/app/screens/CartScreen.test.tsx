import { cleanup, screen, waitFor, within } from '@testing-library/react'
import { loadCart, saveCart } from '@/features/cart/utils/savedCart'
import { saveSession } from '@/lib/session'
import { answer, fakeApi, newSession, sentRequests } from '@/testing/fakeApi'
import { lamp, shoes } from '@/testing/products'
import { renderApp } from '@/testing/renderApp'

const mug = { ...lamp, id: 'mug-1', name: 'Coffee mug', price: 10, stock: 3 }

const UUID = /^[0-9a-f-]{36}$/

const summary = () => within(screen.getByRole('region', { name: 'Order summary' }))

test('a product goes from the list to the cart', async () => {
  fakeApi(answer(200, [lamp, shoes]), answer(200, [lamp, shoes]))
  const { user } = renderApp('/products')

  await user.click(await screen.findByRole('button', { name: 'Add to cart: Desk lamp' }))
  await user.click(screen.getByRole('button', { name: 'Add to cart: Desk lamp' }))
  expect(screen.getByText('2 in cart')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Add to cart: Running shoes' })).not.toBeInTheDocument()
  await user.click(screen.getByRole('link', { name: 'Cart 2' }))

  expect(await screen.findByRole('link', { name: 'Desk lamp' })).toHaveAttribute('href', '/products/lamp-1')
  expect(summary().getByText('$79.80')).toBeInTheDocument()
})

test('the detail adds a product until there is no more stock', async () => {
  fakeApi(answer(200, { ...lamp, stock: 2 }))
  const { user } = renderApp('/products/lamp-1')
  const button = await screen.findByRole('button', { name: 'Add to cart: Desk lamp' })

  await user.click(button)
  expect(button).toBeEnabled()
  await user.click(button)

  expect(button).toBeDisabled()
  expect(loadCart().cart).toEqual({ 'lamp-1': 2 })
})

test('the detail of a product with no stock has no button', async () => {
  fakeApi(answer(200, shoes))
  renderApp('/products/shoes-1')

  expect(await screen.findByText('Out of stock')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument()
})

test('the user changes quantities and removes products', async () => {
  saveCart({ cart: { 'lamp-1': 1, 'mug-1': 2 }, orderKey: null })
  fakeApi(answer(200, [lamp, mug]))
  const { user } = renderApp('/cart')

  const mugQuantity = within(await screen.findByRole('group', { name: 'Quantity of Coffee mug' }))
  expect(summary().getByText('$59.90')).toBeInTheDocument()
  await user.click(mugQuantity.getByRole('button', { name: 'Add one' }))
  expect(summary().getByText('$69.90')).toBeInTheDocument()
  expect(mugQuantity.getByRole('button', { name: 'Add one' })).toBeDisabled()
  await user.click(screen.getByRole('button', { name: 'Remove Coffee mug' }))
  expect(summary().getByText('$39.90')).toBeInTheDocument()
  expect(loadCart().cart).toEqual({ 'lamp-1': 1 })
  await user.click(screen.getByRole('button', { name: 'Remove Desk lamp' }))

  expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument()
})

test('a signed-in user places the order, and the cart is empty again', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 2, 'mug-1': 1 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp, mug]), answer(201, {}))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))

  expect(await screen.findByText('Thank you. We have your order.')).toBeInTheDocument()
  await waitFor(() => expect(loadCart().cart).toEqual({}))
  expect(sentRequests(fetch)[1]).toEqual({
    path: '/api/v1/orders',
    method: 'POST',
    authorization: 'Bearer token-1',
    idempotencyKey: expect.stringMatching(UUID),
    body: {
      items: [
        { productId: 'lamp-1', quantity: 2 },
        { productId: 'mug-1', quantity: 1 },
      ],
    },
  })
})

test('a double click sends one order, and the cart cannot change while it is sent', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 2 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp]))
  const { user } = renderApp('/cart')
  const button = await screen.findByRole('button', { name: 'Place order' })
  fetch.mockReturnValueOnce(new Promise(() => {}))

  await user.dblClick(button)

  expect(fetch).toHaveBeenCalledTimes(2)
  expect(button).toHaveAttribute('aria-busy', 'true')
  expect(screen.getByRole('button', { name: 'Remove Desk lamp' })).toBeDisabled()
})

test('a user with no session signs in and comes back to the same cart', async () => {
  saveCart({ cart: { 'lamp-1': 2 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp]), answer(200, newSession()), answer(200, [lamp]))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Sign in to place the order' }))
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Password'), 'a good password')
  await user.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(await screen.findByRole('button', { name: 'Place order' })).toBeInTheDocument()
  expect(summary().getByText('$79.80')).toBeInTheDocument()
  expect(sentRequests(fetch).map(({ path }) => path)).not.toContain('/api/v1/orders')
})

test('when the stock is not enough, the cart shows the new stock', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 5 }, orderKey: null })
  fakeApi(
    answer(200, [lamp]),
    answer(409, { code: 'INSUFFICIENT_STOCK', detail: 'Product lamp-1 has 2 units, but 5 were requested' }),
    answer(200, [{ ...lamp, stock: 2 }]),
  )
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))

  expect(await screen.findByText('Only 2 in stock')).toBeInTheDocument()
  expect(screen.getByRole('alert')).toHaveTextContent('There is not enough stock')
  // The cart was sent before, so the API decides on the next try.
  expect(screen.getByRole('button', { name: 'Place order' })).toBeEnabled()
  await user.click(screen.getByRole('button', { name: 'Remove one' }))
  expect(loadCart().cart).toEqual({ 'lamp-1': 2 })
  expect(screen.getByRole('button', { name: 'Place order' })).toBeEnabled()
})

test.each([
  ['VERSION_CONFLICT', 409, 'Another person bought one of these products at the same time. Try again.'],
  ['PRODUCT_NOT_FOUND', 404, 'A product is not for sale anymore'],
])('%s shows a clear message and loads the products again', async (code, status, message) => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp]), answer(status, { code, detail: 'Technical text' }), answer(200, [lamp]))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))

  expect(await screen.findByRole('alert')).toHaveTextContent(message)
  expect(fetch).toHaveBeenCalledTimes(3)
  expect(loadCart().cart).toEqual({ 'lamp-1': 1 })
})

test('with no network, the order fails and the cart stays', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  fakeApi(answer(200, [lamp]), new TypeError('Failed to fetch'))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('We cannot connect to the server')
  expect(screen.getByRole('button', { name: 'Place order' })).toBeEnabled()
  expect(loadCart().cart).toEqual({ 'lamp-1': 1 })
})

test('when the API rejects the token, the user can sign in again', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  fakeApi(answer(200, [lamp]), answer(401, { code: 'UNAUTHORIZED', detail: 'Sign in to use this resource' }))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))

  expect(await screen.findByRole('button', { name: 'Sign in to place the order' })).toBeEnabled()
  expect(loadCart().cart).toEqual({ 'lamp-1': 1 })
})

test('sold out and deleted products must leave the cart before the order', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1, 'shoes-1': 1, 'deleted-1': 1 }, orderKey: null })
  fakeApi(answer(200, [lamp, shoes]))
  const { user } = renderApp('/cart')

  expect(await screen.findByText('Out of stock')).toBeInTheDocument()
  expect(screen.getByText('This product is not for sale anymore.')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Place order' })).toBeDisabled()
  await user.click(screen.getByRole('button', { name: 'Remove Running shoes' }))
  await user.click(screen.getByRole('button', { name: 'Remove' }))

  expect(screen.getByRole('button', { name: 'Place order' })).toBeEnabled()
})

test('an error of the products has a button to try again', async () => {
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  fakeApi(new TypeError('Failed to fetch'), answer(200, [lamp]))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Try again' }))

  expect(await screen.findByRole('link', { name: 'Desk lamp' })).toBeInTheDocument()
})

const noNetwork = () => new TypeError('Failed to fetch')

/** The key of each order that the application sent. */
const sentKeys = (fetch: ReturnType<typeof fakeApi>) =>
  sentRequests(fetch)
    .filter(({ path }) => path === '/api/v1/orders')
    .map(({ idempotencyKey }) => idempotencyKey)

test('a new try sends the same key', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp]), noNetwork(), answer(201, {}))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))
  await screen.findByRole('alert')
  await user.click(screen.getByRole('button', { name: 'Place order' }))
  await screen.findByText('Thank you. We have your order.')

  const [firstKey, secondKey] = sentKeys(fetch)
  expect(firstKey).toMatch(UUID)
  expect(secondKey).toBe(firstKey)
  // The next cart starts with no key.
  await waitFor(() => expect(loadCart()).toEqual({ cart: {}, orderKey: null }))
})

test('after a refresh, the same key is sent, also when the first try took the last units', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  const soldOutLamp = { ...lamp, stock: 0 }
  const fetch = fakeApi(answer(200, [lamp]), noNetwork(), answer(200, [soldOutLamp]), answer(201, {}))
  const { user } = renderApp('/cart')
  await user.click(await screen.findByRole('button', { name: 'Place order' }))
  await screen.findByRole('alert')

  cleanup()
  renderApp('/cart')
  await user.click(await screen.findByRole('button', { name: 'Place order' }))
  await screen.findByText('Thank you. We have your order.')

  const [firstKey, secondKey] = sentKeys(fetch)
  expect(firstKey).toMatch(UUID)
  expect(secondKey).toBe(firstKey)
})

test('a changed cart sends a new key', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp]), noNetwork(), answer(201, {}))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))
  await screen.findByRole('alert')
  await user.click(screen.getByRole('button', { name: 'Add one' }))
  await user.click(screen.getByRole('button', { name: 'Place order' }))
  await screen.findByText('Thank you. We have your order.')

  const [firstKey, secondKey] = sentKeys(fetch)
  expect(secondKey).toMatch(UUID)
  expect(secondKey).not.toBe(firstKey)
})

test('when the first try is not finished, the next try sends the same key', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp]), answer(409, { code: 'DUPLICATE_ORDER' }), answer(201, {}))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('We are still working on your order')
  await user.click(screen.getByRole('button', { name: 'Place order' }))
  await screen.findByText('Thank you. We have your order.')

  const [firstKey, secondKey] = sentKeys(fetch)
  expect(secondKey).toBe(firstKey)
})

test('when the key belongs to a different order, the next try sends a new key', async () => {
  saveSession(newSession())
  saveCart({ cart: { 'lamp-1': 1 }, orderKey: null })
  const fetch = fakeApi(answer(200, [lamp]), answer(422, { code: 'IDEMPOTENCY_KEY_REUSED' }), answer(201, {}))
  const { user } = renderApp('/cart')

  await user.click(await screen.findByRole('button', { name: 'Place order' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('We already have an order from you')
  await user.click(screen.getByRole('button', { name: 'Place order' }))
  await screen.findByText('Thank you. We have your order.')

  const [firstKey, secondKey] = sentKeys(fetch)
  expect(secondKey).toMatch(UUID)
  expect(secondKey).not.toBe(firstKey)
})
