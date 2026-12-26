import { useState, type ReactNode } from 'react'
import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import { Heading } from '@/components/atoms/Heading'
import { Input } from '@/components/atoms/Input'
import { ProductImage } from '@/components/atoms/ProductImage'
import { Select } from '@/components/atoms/Select'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Spinner } from '@/components/atoms/Spinner'
import { Text } from '@/components/atoms/Text'
import { Textarea } from '@/components/atoms/Textarea'
import { TextLink } from '@/components/atoms/TextLink'
import { Alert } from '@/components/molecules/Alert'
import { ConfirmDialog } from '@/components/molecules/ConfirmDialog'
import { CartItem } from '@/features/cart/components/CartItem'
import { EmptyState } from '@/components/molecules/EmptyState'
import { ProductCard } from '@/features/products/components/ProductCard'
import { QuantityPicker } from '@/components/molecules/QuantityPicker'
import { SelectField } from '@/components/molecules/SelectField'
import { TextareaField } from '@/components/molecules/TextareaField'
import { TextField } from '@/components/molecules/TextField'
import { CartSummary } from '@/features/cart/components/CartSummary'
import { Header } from '@/components/organisms/Header'
import { OrderCard } from '@/features/orders/components/OrderCard'
import { ProductFilters } from '@/features/products/components/ProductFilters'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { noFilters } from '@/features/products/utils/filters'
import { AuthTemplate } from '@/components/templates/AuthTemplate'
import { ShopTemplate } from '@/components/templates/ShopTemplate'

const colors = [
  ['navy', 'bg-navy'],
  ['coral', 'bg-coral'],
  ['sand', 'bg-sand'],
  ['gray-50', 'bg-gray-50'],
  ['gray-100', 'bg-gray-100'],
  ['gray-200', 'bg-gray-200'],
  ['gray-300', 'bg-gray-300'],
  ['gray-400', 'bg-gray-400'],
  ['gray-500', 'bg-gray-500'],
  ['gray-600', 'bg-gray-600'],
  ['danger', 'bg-danger'],
  ['danger-soft', 'bg-danger-soft'],
  ['success', 'bg-success'],
  ['success-soft', 'bg-success-soft'],
]

const doNothing = () => {}

const Section = ({ title, children }: Readonly<{ title: string; children: ReactNode }>) => {
  return (
    <section className="flex flex-col gap-6 border-t border-gray-200 py-10">
      <Heading level={2}>{title}</Heading>
      {children}
    </section>
  )
}

const Example = ({ name, children }: Readonly<{ name: string; children: ReactNode }>) => {
  return (
    <div className="flex flex-col gap-3">
      <Text>{name}</Text>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  )
}

const Frame = ({ name, children }: Readonly<{ name: string; children: ReactNode }>) => {
  return (
    <div className="flex flex-col gap-3">
      <Text>{name}</Text>
      <div className="overflow-hidden rounded-card border border-gray-300 *:min-h-0">{children}</div>
    </div>
  )
}

/** Shows every component with example data. Only for development: it is not in the build. */
export const DesignSystem = () => {
  const [quantity, setQuantity] = useState(2)
  const [filters, setFilters] = useState(noFilters)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const closeDialog = () => setIsDialogOpen(false)

  const header = <Header cartCount={quantity} isSignedIn isAdmin={false} onSignOut={doNothing} />
  const cards = (
    <>
      <ProductCard name="Desk lamp" category="Home" price={39.9} stock={8} href="/products/1" onAddToCart={doNothing} />
      <ProductCard
        name="Wireless headphones with a very long product name"
        category="Electronics"
        price={1249}
        stock={3}
        href="/products/2"
        onAddToCart={doNothing}
      />
      <ProductCard name="Phone case" category="Electronics" price={15} stock={0} href="/products/3" onAddToCart={doNothing} />
    </>
  )
  const filterForm = (
    <ProductFilters values={filters} onSearch={setFilters} />
  )
  const cartItem = (
    <CartItem
      name="Desk lamp"
      unitPrice={39.9}
      quantity={quantity}
      stock={8}
      href="/products/1"
      onQuantityChange={setQuantity}
      onRemove={doNothing}
    />
  )

  return (
    <div className="mx-auto max-w-page px-6 py-10">
      <Heading className="mb-10">Design system</Heading>

      <Section title="Tokens">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {colors.map(([name, background]) => (
            <div key={name}>
              <div className={`h-16 rounded-tile border border-gray-200 ${background}`} />
              <Text className="mt-1">{name}</Text>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Atoms">
        <Example name="Heading">
          <div className="flex flex-col gap-3">
            <Heading level={3} size={1}>Size 1</Heading>
            <Heading level={3} size={2}>Size 2</Heading>
            <Heading level={3}>Size 3</Heading>
            <Heading level={3} size={4}>Size 4</Heading>
          </div>
        </Example>
        <Example name="Text and TextLink">
          <Text size="base">Base text</Text>
          <Text>Small text</Text>
          <TextLink href="/">A link</TextLink>
        </Example>
        <Example name="Button">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="plain">Plain</Button>
          <Button disabled>Disabled</Button>
          <Button isLoading>Loading</Button>
        </Example>
        <Example name="Input, Select and Textarea">
          <Input aria-label="Example input" placeholder="Placeholder" className="max-w-xs" />
          <Input aria-label="Wrong input" invalid defaultValue="Wrong value" className="max-w-xs" />
          <Select aria-label="Example select" className="w-full max-w-xs">
            <option>First option</option>
          </Select>
          <Textarea aria-label="Example textarea" placeholder="Placeholder" className="max-w-xs" />
        </Example>
        <Example name="Badge">
          <Badge>Neutral</Badge>
          <Badge tone="success">Success</Badge>
          <Badge tone="danger">Danger</Badge>
        </Example>
        <Example name="Spinner, Skeleton and ProductImage">
          <Spinner />
          <Skeleton className="h-12 w-40" />
          <ProductImage name="Lamp" className="size-20" />
          <ProductImage name="Desk lamp" imageUrl="/images/products/desk-lamp.webp" className="size-20" />
        </Example>
      </Section>

      <Section title="Molecules">
        <div className="grid gap-6 md:grid-cols-3">
          <TextField label="Name" />
          <TextField label="Email" defaultValue="ana@" error="Write a valid email" />
          <SelectField label="Category">
            <option>All categories</option>
          </SelectField>
          <TextareaField label="Description" />
        </div>
        <Alert action={<Button variant="secondary">Try again</Button>}>We could not load the products.</Alert>
        <Alert tone="success">Your order was created.</Alert>
        <Example name="QuantityPicker">
          <QuantityPicker label="Desk lamp" value={quantity} max={8} onChange={setQuantity} />
        </Example>
        <Example name="ConfirmDialog">
          <Button variant="secondary" onClick={() => setIsDialogOpen(true)}>
            Open the dialog
          </Button>
          {isDialogOpen && (
            <ConfirmDialog title="Delete Desk lamp?" confirmLabel="Delete" onConfirm={closeDialog} onCancel={closeDialog}>
              You cannot undo this.
            </ConfirmDialog>
          )}
        </Example>
        {cartItem}
        <EmptyState title="Your cart is empty" action={<Button href="/products">See products</Button>} />
      </Section>

      <Section title="Organisms">
        <Frame name="Header, signed out">
          <Header cartCount={0} isSignedIn={false} isAdmin={false} onSignOut={doNothing} />
        </Frame>
        <Example name="ProductGrid, loading">
          <div className="w-full">
            <ProductGrid isLoading />
          </div>
        </Example>
        <div className="grid items-start gap-6 lg:grid-cols-3">
          <CartSummary total={79.8} order={{ status: 'idle' }} isSignedIn canOrder onContinue={doNothing} />
          <CartSummary
            total={79.8}
            order={{ status: 'failed', message: 'There is not enough stock. Check the products in your cart.' }}
            isSignedIn
            canOrder
            onContinue={doNothing}
          />
          <OrderCard
            createdAt="2026-12-25T15:00:00Z"
            status="PAID"
            total={94.8}
            items={[
              { productId: '1', productName: 'Desk lamp', quantity: 2, subtotal: 79.8 },
              { productId: '3', productName: 'Phone case', quantity: 1, subtotal: 15 },
            ]}
          />
        </div>
      </Section>

      <Section title="Templates">
        <Frame name="AuthTemplate">
          <AuthTemplate title="Sign in" footer={<TextLink href="/sign-up">Sign up</TextLink>}>
            <TextField label="Email" type="email" />
            <TextField label="Password" type="password" />
            <Button>Sign in</Button>
          </AuthTemplate>
        </Frame>
        <Frame name="ShopTemplate, aside-left">
          <ShopTemplate header={header} title="Products" layout="aside-left">
            {filterForm}
            <ProductGrid>{cards}</ProductGrid>
          </ShopTemplate>
        </Frame>
        <Frame name="ShopTemplate, half">
          <ShopTemplate header={header} layout="half">
            <ProductImage name="Desk lamp" />
            <div className="flex flex-col items-start gap-4">
              <Badge>Home</Badge>
              <Heading size={2}>Desk lamp</Heading>
              <span className="text-base font-semibold">$39.90</span>
              <Text size="base">A small lamp for your desk.</Text>
              <QuantityPicker label="Desk lamp" value={quantity} max={8} onChange={setQuantity} />
              <Button>Add to cart</Button>
            </div>
          </ShopTemplate>
        </Frame>
        <Frame name="ShopTemplate, aside-right">
          <ShopTemplate header={header} title="Cart" layout="aside-right">
            {cartItem}
            <CartSummary total={39.9 * quantity} order={{ status: 'idle' }} isSignedIn canOrder onContinue={doNothing} />
          </ShopTemplate>
        </Frame>
      </Section>
    </div>
  )
}
