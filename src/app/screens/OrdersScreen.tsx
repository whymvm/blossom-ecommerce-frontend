import { useLocation } from 'react-router'
import { Text } from '@/components/atoms/Text'
import { Alert } from '@/components/molecules/Alert'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { AppHeader } from '../AppHeader'

export const OrdersScreen = () => {
  const { state } = useLocation()

  return (
    <ShopTemplate header={<AppHeader />} title="Orders">
      {state?.isOrderPlaced && <Alert tone="success">Thank you. We have your order.</Alert>}
      <Text>Your orders will be here soon.</Text>
    </ShopTemplate>
  )
}
