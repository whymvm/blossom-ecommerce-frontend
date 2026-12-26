/** Orders as the API sends them. */
export const paidOrder = {
  id: 'order-2',
  status: 'PAID',
  items: [
    { productId: 'lamp-1', productName: 'Desk lamp', unitPrice: 39.9, quantity: 2, subtotal: 79.8 },
    { productId: 'mug-1', productName: 'Coffee mug', unitPrice: 10, quantity: 1, subtotal: 10 },
  ],
  total: 89.8,
  createdAt: '2026-12-20T15:00:00Z',
}

export const pendingOrder = {
  id: 'order-1',
  status: 'PENDING',
  items: [{ productId: 'shoes-1', productName: 'Running shoes', unitPrice: 110, quantity: 1, subtotal: 110 }],
  total: 110,
  createdAt: '2026-12-10T15:00:00Z',
}
