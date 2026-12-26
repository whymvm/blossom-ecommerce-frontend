import { useLocation, useNavigate } from 'react-router'
import { Button } from '@/components/atoms/Button'
import { Alert } from '@/components/molecules/Alert'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { AdminProductList } from '@/features/products/components/AdminProductList'
import { AppHeader } from '../AppHeader'

export const AdminProductsScreen = () => {
  const { key, state } = useLocation()
  const navigate = useNavigate()

  /** Opens this page again. The new `key` of the location makes the list load the products again. */
  const showDeleted = (name: string) =>
    navigate('/admin/products', { replace: true, state: { message: `${name} is deleted.` } })

  return (
    <ShopTemplate header={<AppHeader />} title="Manage products">
      {state?.message && <Alert tone="success">{state.message}</Alert>}
      <Button href="/admin/products/new" className="justify-self-start">
        Add product
      </Button>
      <AdminProductList key={key} onDeleted={showDeleted} />
    </ShopTemplate>
  )
}
