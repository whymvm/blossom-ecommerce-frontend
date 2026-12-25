import { render, screen } from '@testing-library/react'
import { CartSummary } from './CartSummary'

test('the cart summary shows the error of the order', () => {
  render(<CartSummary total={10} error="Not enough stock" onPlaceOrder={vi.fn()} />)

  expect(screen.getByRole('alert')).toHaveTextContent('Not enough stock')
})
