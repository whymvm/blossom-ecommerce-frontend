import clsx from 'clsx'
import type { ComponentProps } from 'react'

const sizes = {
  1: 'text-h1-mobile sm:text-h1',
  2: 'text-h2-mobile sm:text-h2',
  3: 'text-h3-mobile sm:text-h3',
  4: 'text-base font-semibold',
}

type Level = keyof typeof sizes

type HeadingProps = Readonly<ComponentProps<'h1'> & { level?: Level; size?: Level }>

/** `level` is the HTML tag. `size` is the look, when it must be different from the tag. */
export const Heading = ({ level = 1, size = level, className, ...props }: HeadingProps) => {
  const Tag = `h${level}` as const

  return <Tag {...props} className={clsx('text-navy', sizes[size], className)} />
}
