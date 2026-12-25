import { Outlet, ScrollRestoration } from 'react-router'

/** Wraps every page. A new page opens at the top, not at the scroll position of the page before. */
export const RootLayout = () => {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
