import clsx from 'clsx'

type SkeletonProps = Readonly<{ className?: string }>

/** A gray shape that takes the place of content while it loads. Give it a size with `className`. */
export const Skeleton = ({ className }: SkeletonProps) => {
  return <div aria-hidden="true" className={clsx('animate-pulse rounded-control bg-gray-200', className)} />
}
