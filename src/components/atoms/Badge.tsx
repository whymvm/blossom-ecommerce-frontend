import clsx from 'clsx'
import type { ReactNode } from 'react'

const tones = {
  neutral: 'bg-sand text-navy',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-navy',
}

export type BadgeTone = keyof typeof tones

type BadgeProps = Readonly<{ tone?: BadgeTone; children: ReactNode }>

export const Badge = ({ tone = 'neutral', children }: BadgeProps) => {
  return (
    <span className={clsx('inline-flex rounded-full px-3 py-1 text-xs font-medium', tones[tone])}>{children}</span>
  )
}
