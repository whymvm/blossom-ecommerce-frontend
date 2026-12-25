import { Text } from '@/components/atoms/Text'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { AppHeader } from '../AppHeader'

export const ProductsScreen = () => {
  return (
    <ShopTemplate header={<AppHeader />} title="Products">
      <Text>The products will be here soon.</Text>
    </ShopTemplate>
  )
}
