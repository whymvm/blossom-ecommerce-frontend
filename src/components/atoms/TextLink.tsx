import clsx from 'clsx'
import { Link, type LinkProps } from './Link'

export const TextLink = ({ className, ...props }: LinkProps) => {
  return (
    <Link
      {...props}
      className={clsx(
        'rounded-tile text-sm font-semibold text-navy underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral data-hover:decoration-coral',
        className,
      )}
    />
  )
}
