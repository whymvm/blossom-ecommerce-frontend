import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { noFilters } from '../utils/filters'
import { ProductFilters } from './ProductFilters'

test('the filters are sent only with the button, and keep the other values', async () => {
  const onSearch = vi.fn()
  render(<ProductFilters values={{ ...noFilters, minPrice: '5.50' }} onSearch={onSearch} />)

  await userEvent.type(screen.getByLabelText('Name'), 'lamp')
  await userEvent.selectOptions(screen.getByLabelText('Category'), 'Home')
  expect(onSearch).not.toHaveBeenCalled()
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))

  expect(onSearch.mock.calls[0][0]).toEqual({ name: 'lamp', category: 'HOME', minPrice: '5.50', maxPrice: '' })
})

test('the max price cannot be less than the min price', async () => {
  const onSearch = vi.fn()
  render(<ProductFilters values={noFilters} onSearch={onSearch} />)

  await userEvent.type(screen.getByLabelText('Min price'), '50')
  await userEvent.type(screen.getByLabelText('Max price'), '9')
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))

  expect(await screen.findByText('Use a number that is not less than the min price')).toBeInTheDocument()
  expect(onSearch).not.toHaveBeenCalled()
})

test('clear also deletes the text that was not sent', async () => {
  const onSearch = vi.fn()
  render(<ProductFilters values={noFilters} onSearch={onSearch} />)

  await userEvent.type(screen.getByLabelText('Name'), 'lamp')
  await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }))

  expect(screen.getByLabelText('Name')).toHaveValue('')
  expect(onSearch).toHaveBeenCalledWith(noFilters)
})
