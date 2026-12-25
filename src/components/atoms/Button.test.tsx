import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { Button } from './Button'

test('a button with an href is a link', () => {
  render(<Button href="/products">See products</Button>, { wrapper: MemoryRouter })

  expect(screen.getByRole('link', { name: 'See products' })).toHaveAttribute('href', '/products')
})

test('a loading button cannot be clicked', async () => {
  const onClick = vi.fn()
  render(
    <Button isLoading onClick={onClick}>
      Save
    </Button>,
  )

  await userEvent.click(screen.getByRole('button', { name: 'Save' }))

  expect(onClick).not.toHaveBeenCalled()
})
