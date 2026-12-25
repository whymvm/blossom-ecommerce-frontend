import { render, screen } from '@testing-library/react'
import { TextField } from './TextField'

test('a text field connects the label and the error to the input', () => {
  render(<TextField label="Email" error="Write a valid email" />)

  const input = screen.getByLabelText('Email')
  expect(input).toBeInvalid()
  expect(input).toHaveAccessibleDescription('Write a valid email')
})
