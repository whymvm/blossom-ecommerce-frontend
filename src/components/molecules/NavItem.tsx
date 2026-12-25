import type { ReactNode } from 'react'
import { NavLink } from 'react-router'

type NavItemProps = Readonly<{ href: string; children: ReactNode; onClick?: () => void }>

/** The router adds `aria-current="page"` to the link of the current page. */
export const NavItem = ({ href, children, onClick }: NavItemProps) => {
  return (
    <NavLink
      to={href}
      onClick={onClick}
      className="flex items-center gap-2 rounded-card px-3 py-2 text-sm font-medium text-navy decoration-coral decoration-2 underline-offset-8 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-coral aria-[current=page]:underline"
    >
      {children}
    </NavLink>
  )
}
