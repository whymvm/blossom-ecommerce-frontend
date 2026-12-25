import { Text } from '@/components/atoms/Text'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { AppHeader } from '../AppHeader'

export const OrdersScreen = () => {
  return (
    <ShopTemplate header={<AppHeader />} title="Orders">
      <Text>Your orders will be here soon.</Text>
    </ShopTemplate>
  )
}
