const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })

export function formatPrice(value: number) {
  return price.format(value)
}

export function formatDate(isoDate: string) {
  return date.format(new Date(isoDate))
}
