import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QuantityPicker } from './QuantityPicker'

test('the quantity stays between one and the stock', () => {
  const { rerender } = render(<QuantityPicker label="Lamp" value={1} max={2} onChange={vi.fn()} />)
  expect(screen.getByRole('button', { name: 'Remove one' })).toBeDisabled()

  rerender(<QuantityPicker label="Lamp" value={2} max={2} onChange={vi.fn()} />)
  expect(screen.getByRole('button', { name: 'Add one' })).toBeDisabled()
})

test('the quantity picker gives the new quantity', async () => {
  const onChange = vi.fn()
  render(<QuantityPicker label="Lamp" value={2} max={5} onChange={onChange} />)

  await userEvent.click(screen.getByRole('button', { name: 'Add one' }))
  await userEvent.click(screen.getByRole('button', { name: 'Remove one' }))

  expect(onChange.mock.calls).toEqual([[3], [1]])
})
