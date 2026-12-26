import { render, screen } from '@testing-library/react'
import { ProductGrid } from './ProductGrid'

test('the product grid says that it is loading', () => {
  render(<ProductGrid isLoading />)

  expect(screen.getByRole('status')).toHaveTextContent('Loading products')
})
