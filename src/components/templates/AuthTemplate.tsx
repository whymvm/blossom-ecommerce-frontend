import type { ReactNode } from 'react'
import { Heading } from '@/components/atoms/Heading'

type AuthTemplateProps = Readonly<{
  title: string
  /** The form. */
  children: ReactNode
  /** The link to the other screen, for example "Sign up". */
  footer: ReactNode
}>

/** For sign in and sign up. */
export const AuthTemplate = ({ title, children, footer }: AuthTemplateProps) => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-sand p-6">
      <title>{`${title} | Blossom`}</title>
      <div className="flex w-full max-w-md flex-col gap-8 rounded-panel bg-white p-6 shadow-panel sm:p-10">
        <Heading size={2}>{title}</Heading>
        {children}
        {footer}
      </div>
    </main>
  )
}
