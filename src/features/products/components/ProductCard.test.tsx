import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ProductCard } from './ProductCard'

test('a product without stock cannot go to the cart', () => {
  render(<ProductCard name="Lamp" category="Home" price={10} stock={0} href="/products/1" onAddToCart={vi.fn()} />, {
    wrapper: MemoryRouter,
  })

  expect(screen.getByText('Out of stock')).toBeInTheDocument()
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})
