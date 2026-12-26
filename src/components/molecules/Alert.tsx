import clsx from 'clsx'
import type { ReactNode } from 'react'

type AlertProps = Readonly<{
  tone?: 'danger' | 'success'
  children: ReactNode
  /** For example, a "Try again" button. */
  action?: ReactNode
}>

export const Alert = ({ tone = 'danger', children, action }: AlertProps) => {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={clsx(
        'flex flex-wrap items-center justify-between gap-3 rounded-card p-4 text-sm font-medium',
        tone === 'danger' ? 'bg-danger-soft text-navy' : 'bg-success-soft text-success',
      )}
    >
      <div>{children}</div>
      {action}
    </div>
  )
}
