import { ApiError, request } from '@/lib/apiClient'
import { isCategory, type Category } from '../utils/categories'

export type Product = Readonly<{
  id: string
  name: string
  description: string
  price: number
  category: Category
  stock: number
}>

/** Checks data from outside, because TypeScript only checks our own code. */
const isProduct = (data: unknown): data is Product =>
  typeof data === 'object' &&
  data !== null &&
  'id' in data &&
  typeof data.id === 'string' &&
  'name' in data &&
  typeof data.name === 'string' &&
  'description' in data &&
  typeof data.description === 'string' &&
  'price' in data &&
  typeof data.price === 'number' &&
  'category' in data &&
  isCategory(data.category) &&
  'stock' in data &&
  typeof data.stock === 'number'

const createWrongDataError = () => new ApiError({ detail: 'Something went wrong. Try again in a few minutes.' })

/** `search` is the text after the "?" in the URL. The page and the API use the same filter names. */
export const requestProducts = async (search: string) => {
  const data = await request<unknown>(`/products?${search}`)

  if (!Array.isArray(data) || !data.every(isProduct)) throw createWrongDataError()

  return data
}

export const requestProduct = async (id: string) => {
  const data = await request<unknown>(`/products/${encodeURIComponent(id)}`)

  if (!isProduct(data)) throw createWrongDataError()

  return data
}
