import { screen, waitFor } from '@testing-library/react'
import { answer, fakeApi, sentRequests } from '@/testing/fakeApi'
import { lamp, shoes } from '@/testing/products'
import { renderApp } from '@/testing/renderApp'

test('opens a product from the list', async () => {
  const fetch = fakeApi(answer(200, [lamp]), answer(200, lamp))
  const { user } = renderApp('/products')

  await user.click(await screen.findByRole('link', { name: 'Desk lamp' }))

  expect(await screen.findByRole('heading', { level: 1, name: 'Desk lamp' })).toBeInTheDocument()
  expect(screen.getByRole('img', { name: 'Desk lamp' })).toBeInTheDocument()
  expect(screen.getByText('A small lamp.')).toBeInTheDocument()
  expect(screen.getByText('$39.90')).toBeInTheDocument()
  expect(screen.getByText('Home')).toBeInTheDocument()
  expect(screen.getByText('8 in stock')).toBeInTheDocument()
  await waitFor(() => expect(document.title).toBe('Desk lamp | Blossom'))
  expect(sentRequests(fetch)[1].path).toBe('/api/v1/products/lamp-1')
})

test('says that it is loading, and then that there is no stock', async () => {
  fakeApi(answer(200, shoes))
  renderApp('/products/shoes-1')

  expect(screen.getByRole('status')).toHaveTextContent('Loading product')
  expect(await screen.findByText('Out of stock')).toBeInTheDocument()
})

test.each([
  [404, 'PRODUCT_NOT_FOUND'],
  [400, 'BAD_REQUEST'],
])('a bad link (%s %s) shows that there is no product', async (status, code) => {
  fakeApi(answer(status, { code, detail: 'A technical message' }))
  renderApp('/products/wrong')

  expect(await screen.findByRole('heading', { name: 'Product not found' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'See all products' })).toHaveAttribute('href', '/products')
})

test('an error has a button to try again', async () => {
  fakeApi(new TypeError('Failed to fetch'), answer(200, lamp))
  const { user } = renderApp('/products/lamp-1')

  expect(await screen.findByRole('alert')).toHaveTextContent('We cannot connect to the server')
  await user.click(screen.getByRole('button', { name: 'Try again' }))

  expect(await screen.findByRole('heading', { name: 'Desk lamp' })).toBeInTheDocument()
})

test('shows an error when the answer is not a product', async () => {
  fakeApi(answer(200, {}))
  renderApp('/products/lamp-1')

  expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong')
})
