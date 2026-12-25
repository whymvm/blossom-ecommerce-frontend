import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { App } from '@/app/App'
import { routes } from '@/app/routes'

/** Opens the real application on one page. */
export const renderApp = (path: string) => {
  render(<App router={createMemoryRouter(routes, { initialEntries: [path] })} />)

  return { user: userEvent.setup() }
}
