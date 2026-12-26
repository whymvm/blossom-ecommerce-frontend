import { screen } from '@testing-library/react'
import { saveSession } from '@/lib/session'
import { answer, fakeApi, newAdminSession, sentRequests } from '@/testing/fakeApi'
import { lamp, shoes } from '@/testing/products'
import { renderApp } from '@/testing/renderApp'

type User = ReturnType<typeof renderApp>['user']

const validValues = {
  Name: 'Tea pot',
  'Description (optional)': '',
  Price: '24.50',
  Stock: '5',
  'Image URL (optional)': '',
}

const save = (user: User) => user.click(screen.getByRole('button', { name: 'Save product' }))

const addProduct = async (values: Partial<typeof validValues> = {}, category = 'Home') => {
  saveSession(newAdminSession())
  const { user } = renderApp('/admin/products/new')

  for (const [label, value] of Object.entries({ ...validValues, ...values })) {
    if (value === '') continue
    await user.click(screen.getByLabelText(label))
    await user.paste(value)
  }

  await user.selectOptions(screen.getByLabelText('Category'), category)
  await save(user)
}

describe('add', () => {
  test('sends the new product and shows it in the list', async () => {
    const teaPot = { ...lamp, id: 'pot-1', name: 'Tea pot' }
    const fetch = fakeApi(answer(201, teaPot), answer(200, [lamp, teaPot]))

    await addProduct({ Name: ' Tea pot ' })

    expect(await screen.findByText('Tea pot is saved.')).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: 'Delete Tea pot' })).toBeInTheDocument()
    expect(sentRequests(fetch)[0]).toMatchObject({
      method: 'POST',
      path: '/api/v1/products',
      authorization: expect.stringContaining('Bearer '),
      body: { name: 'Tea pot', description: '', price: 24.5, category: 'HOME', stock: 5, imageUrl: null },
    })
  })

  test.each([
    ['Name', { Name: ' ' }, 'Write a name'],
    ['Name', { Name: 'a'.repeat(256) }, 'Use 255 characters or less'],
    ['Price', { Price: '' }, 'Write a price'],
    ['Price', { Price: '0' }, 'Use a price that is more than 0'],
    ['Price', { Price: '-5' }, 'Use 10 digits or less, and 2 decimals or less'],
    ['Price', { Price: '1.999' }, 'Use 10 digits or less, and 2 decimals or less'],
    ['Stock', { Stock: '' }, 'Write the stock'],
    ['Stock', { Stock: '-1' }, 'Use a whole number, 0 or more'],
    ['Stock', { Stock: '1.5' }, 'Use a whole number, 0 or more'],
    ['Stock', { Stock: '2147483648' }, 'This number is too large'],
    ['Image URL (optional)', { 'Image URL (optional)': 'http://example.com/pot.webp' }, /^Use a link that starts/],
    ['Image URL (optional)', { 'Image URL (optional)': '//example.com/pot.webp' }, /^Use a link that starts/],
    ['Image URL (optional)', { 'Image URL (optional)': `/${'a'.repeat(2048)}` }, 'Use 2048 characters or less'],
  ])('%s: %o is not valid', async (label, values, message) => {
    const fetch = fakeApi()

    await addProduct(values)

    expect(await screen.findByText(message)).toBeInTheDocument()
    expect(screen.getByLabelText(label)).toBeInvalid()
    expect(fetch).not.toHaveBeenCalled()
  })

  test('the category is required', async () => {
    const fetch = fakeApi()

    await addProduct({}, 'Choose a category')

    expect(await screen.findByText('Choose a category', { selector: 'p' })).toBeInTheDocument()
    expect(screen.getByLabelText('Category')).toBeInvalid()
    expect(fetch).not.toHaveBeenCalled()
  })

  test.each(['https://example.com/pot.webp', '/images/products/pot.webp'])('accepts the image %s', async (imageUrl) => {
    const fetch = fakeApi(answer(201, lamp), answer(200, [lamp]))

    await addProduct({ 'Image URL (optional)': imageUrl })

    expect(await screen.findByText('Tea pot is saved.')).toBeInTheDocument()
    expect(sentRequests(fetch)[0].body).toMatchObject({ imageUrl })
  })

  test('each field error of the API shows next to its field, and the text stays', async () => {
    const errors = { name: 'name is not valid', imageUrl: 'imageUrl is not valid' }
    fakeApi(answer(400, { code: 'INVALID_FIELD', detail: 'Some fields are not valid', errors }))

    await addProduct()

    expect(await screen.findByText('name is not valid')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('name is not valid')
    expect(screen.getByLabelText('Name')).toHaveValue('Tea pot')
    expect(screen.getByLabelText('Image URL (optional)')).toHaveAccessibleDescription('imageUrl is not valid')
  })

  test('an error with no field shows above the form', async () => {
    fakeApi(answer(403, { code: 'FORBIDDEN', detail: 'You are not allowed to do this' }))

    await addProduct()

    expect(await screen.findByRole('alert')).toHaveTextContent('You are not allowed to do this')
  })
})

describe('edit', () => {
  test('starts with the data of the product, and keeps what the user did not change', async () => {
    saveSession(newAdminSession())
    const fetch = fakeApi(answer(200, lamp), answer(200, lamp), answer(200, [{ ...lamp, price: 45 }]))
    const { user } = renderApp('/admin/products/lamp-1')

    const price = await screen.findByLabelText('Price')
    expect(screen.getByLabelText('Name')).toHaveValue('Desk lamp')
    expect(screen.getByLabelText('Category')).toHaveValue('HOME')
    await user.clear(price)
    await user.type(price, '45')
    await save(user)

    expect(await screen.findByText('$45.00')).toBeInTheDocument()
    const { id, ...data } = lamp
    expect(sentRequests(fetch)[1]).toMatchObject({
      method: 'PUT',
      path: `/api/v1/products/${id}`,
      body: { ...data, price: 45 },
    })
  })

  test('a product with no image stays with no image', async () => {
    saveSession(newAdminSession())
    const fetch = fakeApi(answer(200, shoes), answer(200, shoes), answer(200, [shoes]))
    const { user } = renderApp('/admin/products/shoes-1')

    expect(await screen.findByLabelText('Image URL (optional)')).toHaveValue('')
    await save(user)

    expect(await screen.findByText('Running shoes is saved.')).toBeInTheDocument()
    expect(sentRequests(fetch)[1].body).toMatchObject({ imageUrl: null, stock: 0 })
  })

  test('a product that does not exist has a link to the list', async () => {
    saveSession(newAdminSession())
    fakeApi(answer(404, { code: 'PRODUCT_NOT_FOUND', detail: 'It does not exist' }))
    renderApp('/admin/products/lamp-9')

    expect(await screen.findByRole('heading', { name: 'Product not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See all products' })).toHaveAttribute('href', '/admin/products')
  })

  test('when the product does not load, the user can try again', async () => {
    saveSession(newAdminSession())
    fakeApi(new TypeError('Failed to fetch'), answer(200, lamp))
    const { user } = renderApp('/admin/products/lamp-1')

    await user.click(await screen.findByRole('button', { name: 'Try again' }))

    expect(await screen.findByLabelText('Name')).toHaveValue('Desk lamp')
  })
})
