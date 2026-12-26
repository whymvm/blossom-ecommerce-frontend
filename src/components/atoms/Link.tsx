import { DataInteractive } from '@headlessui/react'
import type { ComponentProps } from 'react'
import { Link as RouterLink } from 'react-router'

export type LinkProps = Readonly<Omit<ComponentProps<typeof RouterLink>, 'to'> & { href: string }>

export const Link = ({ href, ...props }: LinkProps) => {
  return (
    <DataInteractive>
      <RouterLink to={href} {...props} />
    </DataInteractive>
  )
}
