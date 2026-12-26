import { fireEvent, render, screen } from '@testing-library/react'
import { ProductImage } from './ProductImage'

test('shows the photo, with the product name as its text', () => {
  render(<ProductImage name="Lamp" imageUrl="/images/lamp.webp" />)

  expect(screen.getByRole('img', { name: 'Lamp' })).toHaveAttribute('src', '/images/lamp.webp')
})

test.each([undefined, null])('shows the first letter when the photo is %s', (imageUrl) => {
  render(<ProductImage name="Lamp" imageUrl={imageUrl} />)

  expect(screen.getByText('L')).toBeInTheDocument()
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
})

test('shows the first letter when the photo does not load, and then tries a new photo', () => {
  const { rerender } = render(<ProductImage name="Lamp" imageUrl="/broken.webp" />)

  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByText('L')).toBeInTheDocument()

  rerender(<ProductImage name="Lamp" imageUrl="/good.webp" />)
  expect(screen.getByRole('img')).toHaveAttribute('src', '/good.webp')
})
