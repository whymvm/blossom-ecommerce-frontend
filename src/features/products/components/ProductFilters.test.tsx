import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductFilters } from './ProductFilters'

test('the product filters give the new values and keep the others', async () => {
  const onChange = vi.fn()
  const values = { name: '', category: '', minPrice: '5', maxPrice: '' }
  render(
    <ProductFilters
      values={values}
      categories={[{ value: 'HOME', label: 'Home' }]}
      onChange={onChange}
      onClear={vi.fn()}
    />,
  )

  await userEvent.selectOptions(screen.getByLabelText('Category'), 'Home')

  expect(onChange).toHaveBeenCalledWith({ ...values, category: 'HOME' })
})
