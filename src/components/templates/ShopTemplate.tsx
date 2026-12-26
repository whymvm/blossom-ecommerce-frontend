import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Heading } from '@/components/atoms/Heading'

const layouts = {
  /** Order history. */
  single: '',
  /** Product list: a narrow column for the filters, then the products. */
  'aside-left': 'lg:grid-cols-[280px_1fr]',
  /** Cart: the products, then a narrow column for the summary. */
  'aside-right': 'lg:grid-cols-[1fr_360px]',
  /** Product detail. */
  half: 'md:grid-cols-2',
}

type ShopTemplateProps = Readonly<{
  header: ReactNode
  /** Leave it out when the content has its own `h1` and `<title>`, as in the product detail. */
  title?: string
  /** A wide photo under the header. */
  banner?: ReactNode
  layout?: keyof typeof layouts
  /** One child for each column. */
  children: ReactNode
}>

/** For every screen with the header. On phones, all layouts have one column. */
export const ShopTemplate = ({ header, title, banner, layout = 'single', children }: ShopTemplateProps) => {
  return (
    <div className="min-h-dvh bg-white">
      {title && <title>{`${title} | Blossom`}</title>}
      {header}
      {banner}
      <main className="mx-auto flex max-w-page flex-col gap-8 px-6 py-10">
        {title && <Heading size={2}>{title}</Heading>}
        <div className={clsx('grid grid-cols-1 items-start gap-10', layouts[layout])}>{children}</div>
      </main>
    </div>
  )
}
