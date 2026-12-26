import { Description, Field, Label } from '@headlessui/react'
import { Textarea, type TextareaProps } from '@/components/atoms/Textarea'

type TextareaFieldProps = Omit<TextareaProps, 'invalid'> & Readonly<{ label: string; error?: string }>

export const TextareaField = ({ label, error, disabled, className, ...props }: TextareaFieldProps) => {
  return (
    <Field disabled={disabled} className={className}>
      <Label className="mb-2 block text-sm font-medium text-navy">{label}</Label>
      <Textarea {...props} invalid={Boolean(error)} />
      {error && <Description className="mt-2 text-sm font-medium text-danger">{error}</Description>}
    </Field>
  )
}
