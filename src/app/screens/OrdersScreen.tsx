import { useLocation } from 'react-router'
import { Alert } from '@/components/molecules/Alert'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { OrderHistory } from '@/features/orders/components/OrderHistory'
import { AppHeader } from '../AppHeader'

export const OrdersScreen = () => {
  const { state } = useLocation()

  return (
    <ShopTemplate header={<AppHeader />} title="Orders">
      {state?.isOrderPlaced && <Alert tone="success">Thank you. We have your order.</Alert>}
      <OrderHistory />
    </ShopTemplate>
  )
}
