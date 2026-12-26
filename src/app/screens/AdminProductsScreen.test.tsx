import { screen, waitFor, within } from '@testing-library/react'
import { saveSession } from '@/lib/session'
import { answer, fakeApi, newAdminSession, newSession, sentRequests } from '@/testing/fakeApi'
import { lamp, shoes } from '@/testing/products'
import { renderApp } from '@/testing/renderApp'

const openDeleteDialog = async (user: ReturnType<typeof renderApp>['user']) => {
  await user.click(await screen.findByRole('button', { name: 'Delete Desk lamp' }))

  return screen.findByRole('alertdialog', { name: 'Delete Desk lamp?' })
}

describe('access', () => {
  test.each(['/admin/products', '/admin/products/new', '/admin/products/lamp-1'])(
    'a customer who opens %s goes to the products',
    async (path) => {
      saveSession(newSession())
      fakeApi(answer(200, [lamp]))
      const { router } = renderApp(path)

      expect(await screen.findByRole('heading', { name: 'Products' })).toBeInTheDocument()
      expect(router.state.location.pathname).toBe('/products')
      expect(screen.queryByRole('link', { name: 'Admin' })).not.toBeInTheDocument()
    },
  )

  test('a user who is not signed in goes to sign in, and an admin comes back', async () => {
    fakeApi(answer(200, newAdminSession()), answer(200, [lamp]))
    const { user, router } = renderApp('/admin/products')

    expect(router.state.location.pathname).toBe('/sign-in')
    await user.type(screen.getByLabelText('Email'), 'admin@example.com')
    await user.type(screen.getByLabelText('Password'), 'a good password')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByRole('heading', { name: 'Manage products' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute('href', '/admin/products')
  })
})

describe('list', () => {
  test('shows all the products, with the actions of each one', async () => {
    saveSession(newAdminSession())
    fakeApi(answer(200, [lamp, shoes]))
    renderApp('/admin/products')

    const [first, second] = await screen.findAllByRole('article')
    expect(first).toHaveTextContent('Desk lampHome8 in stock$39.90')
    expect(within(first).getByRole('link', { name: 'Edit Desk lamp' })).toHaveAttribute('href', '/admin/products/lamp-1')
    expect(second).toHaveTextContent('Running shoesSportsOut of stock$110.00')
    expect(screen.getByRole('link', { name: 'Add product' })).toHaveAttribute('href', '/admin/products/new')
  })

  test('with no products, it says so', async () => {
    saveSession(newAdminSession())
    fakeApi(answer(200, []))
    renderApp('/admin/products')

    expect(await screen.findByRole('heading', { name: 'There are no products yet' })).toBeInTheDocument()
  })

  test('an error has a button to try again', async () => {
    saveSession(newAdminSession())
    fakeApi(new TypeError('Failed to fetch'), answer(200, [lamp]))
    const { user } = renderApp('/admin/products')

    expect(await screen.findByRole('alert')).toHaveTextContent('We cannot connect to the server')
    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(await screen.findByRole('article')).toBeInTheDocument()
  })
})

describe('delete', () => {
  test('deletes the product only after the user confirms, and loads the list again', async () => {
    saveSession(newAdminSession())
    const fetch = fakeApi(answer(200, [lamp, shoes]), new Response(null, { status: 204 }), answer(200, [shoes]))
    const { user } = renderApp('/admin/products')

    const dialog = await openDeleteDialog(user)
    expect(fetch).toHaveBeenCalledTimes(1)
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))

    expect(await screen.findByText('Desk lamp is deleted.')).toBeInTheDocument()
    expect(await screen.findByRole('article')).toHaveTextContent('Running shoes')
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(sentRequests(fetch)[1]).toMatchObject({
      method: 'DELETE',
      path: '/api/v1/products/lamp-1',
      authorization: expect.stringContaining('Bearer '),
      body: null,
    })
  })

  test('cancel and the Escape key close the dialog and delete nothing', async () => {
    saveSession(newAdminSession())
    const fetch = fakeApi(answer(200, [lamp]))
    const { user } = renderApp('/admin/products')

    const dialog = await openDeleteDialog(user)
    const cancel = within(dialog).getByRole('button', { name: 'Cancel' })
    await waitFor(() => expect(cancel).toHaveFocus())
    await user.click(cancel)
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()

    await openDeleteDialog(user)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()

    expect(fetch).toHaveBeenCalledTimes(1)
  })

  test('the dialog stays open while the delete is on its way', async () => {
    saveSession(newAdminSession())
    const fetch = fakeApi(answer(200, [lamp]))
    const { user } = renderApp('/admin/products')

    const dialog = await openDeleteDialog(user)
    fetch.mockReturnValueOnce(new Promise(() => {}))
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))
    await user.keyboard('{Escape}')

    expect(within(dialog).getByRole('button', { name: 'Delete' })).toHaveAttribute('aria-busy', 'true')
    expect(dialog).toBeInTheDocument()
  })

  test.each([
    [
      'a product in an order',
      409,
      { code: 'PRODUCT_IN_USE', detail: 'Product lamp-1 is in an order, so it cannot be deleted' },
      'This product is in an order, so you cannot delete it.',
    ],
    ['another error', 403, { code: 'FORBIDDEN', detail: 'You are not allowed to do this' }, 'You are not allowed to do this'],
  ])('%s shows its message in the dialog, and the product stays', async (_, status, problem, message) => {
    saveSession(newAdminSession())
    fakeApi(answer(200, [lamp]), answer(status, problem))
    const { user } = renderApp('/admin/products')

    const dialog = await openDeleteDialog(user)
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))

    expect(await within(dialog).findByRole('alert')).toHaveTextContent(message)
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    expect(screen.getByRole('article')).toHaveTextContent('Desk lamp')
  })

  test('a product that another admin deleted first leaves the list too', async () => {
    saveSession(newAdminSession())
    fakeApi(answer(200, [lamp]), answer(404, { code: 'PRODUCT_NOT_FOUND', detail: 'It does not exist' }), answer(200, []))
    const { user } = renderApp('/admin/products')

    const dialog = await openDeleteDialog(user)
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))

    expect(await screen.findByRole('heading', { name: 'There are no products yet' })).toBeInTheDocument()
  })
})
