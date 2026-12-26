import { Textarea as HeadlessTextarea, type TextareaProps as HeadlessTextareaProps } from '@headlessui/react'
import clsx from 'clsx'

export type TextareaProps = Readonly<Omit<HeadlessTextareaProps, 'as' | 'className'> & { className?: string }>

/** The same look as `Input`, for a long text. */
export const Textarea = ({ className, rows = 4, ...props }: TextareaProps) => {
  return (
    <HeadlessTextarea
      {...props}
      rows={rows}
      className={clsx(
        'block w-full rounded-control bg-gray-100 p-3 text-base font-medium text-gray-600 placeholder:text-gray-600 sm:text-sm',
        'focus:bg-gray-200 focus:outline-2 focus:outline-coral',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:bg-danger-soft',
        className,
      )}
    />
  )
}
