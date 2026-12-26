import { useNavigate, useParams } from 'react-router'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { EditProduct } from '@/features/products/components/EditProduct'
import { AppHeader } from '../AppHeader'

export const EditProductScreen = () => {
  const { id = '' } = useParams()
  const navigate = useNavigate()

  return (
    <ShopTemplate header={<AppHeader />} title="Edit product">
      <EditProduct
        key={id}
        id={id}
        onSaved={(name) => navigate('/admin/products', { state: { message: `${name} is saved.` } })}
      />
    </ShopTemplate>
  )
}
