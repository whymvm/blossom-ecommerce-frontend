import clsx from 'clsx'
import type { ComponentProps } from 'react'

type TextProps = Readonly<ComponentProps<'p'> & { size?: 'sm' | 'base' }>

export const Text = ({ size = 'sm', className, ...props }: TextProps) => {
  return (
    <p
      {...props}
      className={clsx('font-medium text-gray-500', size === 'sm' ? 'text-sm' : 'text-base', className)}
    />
  )
}
