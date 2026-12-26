import { Select as HeadlessSelect, type SelectProps as HeadlessSelectProps } from '@headlessui/react'
import clsx from 'clsx'

export type SelectProps = Readonly<Omit<HeadlessSelectProps, 'as' | 'className'> & { className?: string }>

export const Select = ({ className, ...props }: SelectProps) => {
  return (
    <span className={clsx('relative block', className)}>
      <HeadlessSelect
        {...props}
        className="block h-12 w-full appearance-none rounded-control bg-gray-100 pr-10 pl-3 text-base font-medium text-gray-600 focus:bg-gray-200 focus:outline-2 focus:outline-coral data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:bg-danger-soft sm:text-sm"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 stroke-navy"
      >
        <path d="M4 6l4 4 4-4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
