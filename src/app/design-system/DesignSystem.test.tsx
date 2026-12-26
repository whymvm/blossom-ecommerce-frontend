import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { DesignSystem } from './DesignSystem'

test('the design system page shows every level', () => {
  render(<DesignSystem />, { wrapper: MemoryRouter })

  for (const name of ['Tokens', 'Atoms', 'Molecules', 'Organisms', 'Templates']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument()
  }
})
