import { Button as HeadlessButton, type ButtonProps as HeadlessButtonProps } from '@headlessui/react'
import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Link, type LinkProps } from './Link'
import { Spinner } from './Spinner'

const base =
  'relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm/[18px] font-semibold transition-colors focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-coral data-disabled:cursor-not-allowed data-disabled:opacity-50'

const variants = {
  primary: 'border-transparent bg-navy text-white data-hover:bg-navy/80',
  secondary: 'border-gray-300 bg-white text-navy data-hover:bg-gray-50',
  danger: 'border-transparent bg-danger text-white data-hover:bg-danger/90',
  plain: 'border-transparent text-navy data-hover:bg-gray-100',
}

type CommonProps = {
  variant?: keyof typeof variants
  className?: string
  children: ReactNode
}

type ButtonProps = Readonly<
  CommonProps &
    (
      | ({ href: string } & Omit<LinkProps, 'className' | 'children'>)
      | ({ href?: never; isLoading?: boolean } & Omit<HeadlessButtonProps, 'as' | 'className' | 'children'>)
    )
>

/** A link when it has an `href`, a button when not. In a form, use `type="submit"`. */
export const Button = ({ variant = 'primary', className, children, ...props }: ButtonProps) => {
  const classes = clsx(base, variants[variant], className)

  if (props.href !== undefined) {
    return (
      <Link {...props} className={classes}>
        {children}
      </Link>
    )
  }

  const { isLoading = false, disabled, ...buttonProps } = props

  return (
    <HeadlessButton
      {...buttonProps}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={classes}
    >
      {isLoading && <Spinner />}
      {children}
    </HeadlessButton>
  )
}
