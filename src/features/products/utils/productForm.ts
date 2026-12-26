import type { Product, ProductData } from '../api/productsApi'
import { isCategory } from './categories'

const MAX_NAME_LENGTH = 255
const MAX_URL_LENGTH = 2048
const MAX_STOCK = 2_147_483_647
const PRICE = /^\d{0,10}(\.\d{1,2})?$/
const WHOLE_NUMBER = /^\d+$/
/** An https link, or a path with only one "/" at the start. Browsers read two as another site. */
const IMAGE_URL = /^(https:\/\/[^\s/]\S*|\/(?!\/)\S*)$/i

/** Text, as the inputs give it. */
export type ProductFormValues = {
  name: string
  description: string
  price: string
  category: string
  stock: string
  imageUrl: string
}

export const emptyProduct: ProductFormValues = {
  name: '',
  description: '',
  price: '',
  category: '',
  stock: '',
  imageUrl: '',
}

export const toFormValues = ({ name, description, price, category, stock, imageUrl }: Product): ProductFormValues => ({
  name,
  description,
  price: String(price),
  category,
  stock: String(stock),
  imageUrl: imageUrl ?? '',
})

/** Call it only with values that passed the rules. The API wants `null`, not an empty text, for "no image". */
export const toProductData = (values: ProductFormValues): ProductData => {
  const { name, description, price, category, stock, imageUrl } = values

  if (!isCategory(category)) throw new Error(`Unknown category: ${category}`)

  return {
    name: name.trim(),
    description: description.trim(),
    price: Number(price),
    category,
    stock: Number(stock),
    imageUrl: imageUrl.trim() || null,
  }
}

const required = (message: string) => (value: string) => value.trim() !== '' || message

const isImageUrl = (value: string) => {
  const url = value.trim()

  if (url.length > MAX_URL_LENGTH) return `Use ${MAX_URL_LENGTH} characters or less`

  return url === '' || IMAGE_URL.test(url) || 'Use a link that starts with https://, or a path that starts with one /'
}

/** The same rules as the API, so the user sees the problem before the form is sent. */
export const productRules = {
  name: {
    maxLength: { value: MAX_NAME_LENGTH, message: `Use ${MAX_NAME_LENGTH} characters or less` },
    validate: required('Write a name'),
  },
  price: {
    validate: {
      required: required('Write a price'),
      form: (price: string) => PRICE.test(price) || 'Use 10 digits or less, and 2 decimals or less',
      positive: (price: string) => Number(price) > 0 || 'Use a price that is more than 0',
    },
  },
  category: { validate: required('Choose a category') },
  stock: {
    validate: {
      required: required('Write the stock'),
      form: (stock: string) => WHOLE_NUMBER.test(stock) || 'Use a whole number, 0 or more',
      max: (stock: string) => Number(stock) <= MAX_STOCK || 'This number is too large',
    },
  },
  imageUrl: { validate: isImageUrl },
}
