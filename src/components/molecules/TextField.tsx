import { Description, Field, Label } from '@headlessui/react'
import { Input, type InputProps } from '@/components/atoms/Input'

type TextFieldProps = Omit<InputProps, 'invalid'> & Readonly<{ label: string; error?: string }>

/** Works with React Hook Form: `<TextField label="Email" error={errors.email?.message} {...register('email')} />`. */
export const TextField = ({ label, error, disabled, className, ...props }: TextFieldProps) => {
  return (
    <Field disabled={disabled} className={className}>
      <Label className="mb-2 block text-sm font-medium text-navy">{label}</Label>
      <Input {...props} invalid={Boolean(error)} />
      {error && <Description className="mt-2 text-sm font-medium text-danger">{error}</Description>}
    </Field>
  )
}
