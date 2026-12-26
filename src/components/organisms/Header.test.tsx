import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { Header } from './Header'

test('the header shows orders only to a signed-in user', () => {
  const { rerender } = render(<Header cartCount={0} isSignedIn={false} isAdmin={false} onSignOut={vi.fn()} />, {
    wrapper: MemoryRouter,
  })
  expect(screen.queryByRole('link', { name: 'Orders' })).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument()

  rerender(<Header cartCount={0} isSignedIn isAdmin={false} onSignOut={vi.fn()} />)
  expect(screen.getByRole('link', { name: 'Orders' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
})

test('the header shows the admin link only to an admin', () => {
  const { rerender } = render(<Header cartCount={0} isSignedIn isAdmin={false} onSignOut={vi.fn()} />, {
    wrapper: MemoryRouter,
  })
  expect(screen.queryByRole('link', { name: 'Admin' })).not.toBeInTheDocument()

  rerender(<Header cartCount={0} isSignedIn isAdmin onSignOut={vi.fn()} />)
  expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute('href', '/admin/products')
})
