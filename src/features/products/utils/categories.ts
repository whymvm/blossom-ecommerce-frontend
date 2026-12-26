/** The categories of the API, with the text that the user sees. */
export const categoryLabels = {
  ELECTRONICS: 'Electronics',
  CLOTHING: 'Clothing',
  HOME: 'Home',
  BOOKS: 'Books',
  SPORTS: 'Sports',
}

export type Category = keyof typeof categoryLabels

export const isCategory = (value: unknown): value is Category =>
  typeof value === 'string' && Object.hasOwn(categoryLabels, value)
