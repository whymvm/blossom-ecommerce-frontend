import { Field, Label } from '@headlessui/react'
import { Select, type SelectProps } from '@/components/atoms/Select'

type SelectFieldProps = SelectProps & Readonly<{ label: string }>

export const SelectField = ({ label, disabled, className, ...props }: SelectFieldProps) => {
  return (
    <Field disabled={disabled} className={className}>
      <Label className="mb-2 block text-sm font-medium text-navy">{label}</Label>
      <Select {...props} />
    </Field>
  )
}
