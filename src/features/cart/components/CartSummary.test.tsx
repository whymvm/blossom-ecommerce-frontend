import { render, screen } from '@testing-library/react'
import { CartSummary } from './CartSummary'

test('the cart summary shows the error of the order', () => {
  render(
    <CartSummary
      total={10}
      order={{ status: 'failed', message: 'Not enough stock' }}
      isSignedIn
      canOrder
      onContinue={vi.fn()}
    />,
  )

  expect(screen.getByRole('alert')).toHaveTextContent('Not enough stock')
  expect(screen.getByRole('button', { name: 'Place order' })).toBeEnabled()
})
