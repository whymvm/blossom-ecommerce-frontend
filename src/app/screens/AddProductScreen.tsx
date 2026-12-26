import { useNavigate } from 'react-router'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { ProductForm } from '@/features/products/components/ProductForm'
import { AppHeader } from '../AppHeader'

export const AddProductScreen = () => {
  const navigate = useNavigate()

  return (
    <ShopTemplate header={<AppHeader />} title="Add product">
      <ProductForm onSaved={(name) => navigate('/admin/products', { state: { message: `${name} is saved.` } })} />
    </ShopTemplate>
  )
}
