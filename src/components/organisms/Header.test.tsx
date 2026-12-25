import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { Header } from './Header'

test('the header shows orders only to a signed-in user', () => {
  const { rerender } = render(<Header cartCount={0} isSignedIn={false} onSignOut={vi.fn()} />, {
    wrapper: MemoryRouter,
  })
  expect(screen.queryByRole('link', { name: 'Orders' })).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument()

  rerender(<Header cartCount={0} isSignedIn onSignOut={vi.fn()} />)
  expect(screen.getByRole('link', { name: 'Orders' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
})
