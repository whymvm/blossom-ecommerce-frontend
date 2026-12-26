import { Input as HeadlessInput, type InputProps as HeadlessInputProps } from '@headlessui/react'
import clsx from 'clsx'

export type InputProps = Readonly<Omit<HeadlessInputProps, 'as' | 'className'> & { className?: string }>

/** 16px text on phones, because iOS zooms the page on smaller inputs. */
export const Input = ({ className, ...props }: InputProps) => {
  return (
    <HeadlessInput
      {...props}
      className={clsx(
        'block h-12 w-full appearance-none rounded-control bg-gray-100 px-3 text-base font-medium text-gray-600 placeholder:text-gray-600 sm:text-sm',
        'focus:bg-gray-200 focus:outline-2 focus:outline-coral',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:bg-danger-soft',
        className,
      )}
    />
  )
}
