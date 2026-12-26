import { Description, Field, Label } from '@headlessui/react'
import { Select, type SelectProps } from '@/components/atoms/Select'

type SelectFieldProps = Omit<SelectProps, 'invalid'> & Readonly<{ label: string; error?: string }>

export const SelectField = ({ label, error, disabled, className, ...props }: SelectFieldProps) => {
  return (
    <Field disabled={disabled} className={className}>
      <Label className="mb-2 block text-sm font-medium text-navy">{label}</Label>
      <Select {...props} invalid={Boolean(error)} />
      {error && <Description className="mt-2 text-sm font-medium text-danger">{error}</Description>}
    </Field>
  )
}
