import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import { Link } from '@/components/atoms/Link'
import { NavItem } from '@/components/molecules/NavItem'

type HeaderProps = Readonly<{
  cartCount: number
  isSignedIn: boolean
  isAdmin: boolean
  onSignOut: () => void
}>

type NavigationProps = HeaderProps & Readonly<{ onNavigate?: () => void }>

const Navigation = ({ cartCount, isSignedIn, isAdmin, onSignOut, onNavigate }: NavigationProps) => {
  return (
    <>
      <NavItem href="/products" onClick={onNavigate}>
        Products
      </NavItem>
      {isSignedIn && (
        <NavItem href="/orders" onClick={onNavigate}>
          Orders
        </NavItem>
      )}
      {isAdmin && (
        <NavItem href="/admin/products" onClick={onNavigate}>
          Admin
        </NavItem>
      )}
      <NavItem href="/cart" onClick={onNavigate}>
        Cart {cartCount > 0 && <Badge>{cartCount}</Badge>}
      </NavItem>
      {isSignedIn ? (
        <Button variant="secondary" onClick={onSignOut}>
          Sign out
        </Button>
      ) : (
        <Button href="/sign-in" onClick={onNavigate}>
          Sign in
        </Button>
      )}
    </>
  )
}

export const Header = (props: HeaderProps) => {
  return (
    <Disclosure as="header" className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-page items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="rounded-tile text-h3-mobile font-semibold text-navy focus-visible:outline-2 focus-visible:outline-coral"
        >
          Blossom
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-4 sm:flex">
          <Navigation {...props} />
        </nav>
        <DisclosureButton className="cursor-pointer rounded-full px-4 py-3 text-sm font-semibold data-focus:outline-2 data-focus:outline-coral data-hover:bg-gray-100 sm:hidden">
          Menu
        </DisclosureButton>
      </div>
      <DisclosurePanel as="nav" aria-label="Main" className="flex flex-col gap-2 px-6 pb-6 sm:hidden">
        {({ close }) => <Navigation {...props} onNavigate={() => close()} />}
      </DisclosurePanel>
    </Disclosure>
  )
}
