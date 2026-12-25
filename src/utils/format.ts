const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })

export const formatPrice = (value: number) => price.format(value)

export const formatDate = (isoDate: string) => date.format(new Date(isoDate))
