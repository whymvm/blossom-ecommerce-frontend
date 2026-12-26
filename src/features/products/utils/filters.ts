/** Text, as the inputs and the URL give it. An empty text means "no filter". */
export type ProductFilterValues = Readonly<{
  name: string
  category: string
  minPrice: string
  maxPrice: string
}>

export const noFilters: ProductFilterValues = { name: '', category: '', minPrice: '', maxPrice: '' }

export const readFilters = (searchParams: URLSearchParams): ProductFilterValues => ({
  name: searchParams.get('name') ?? '',
  category: searchParams.get('category') ?? '',
  minPrice: searchParams.get('minPrice') ?? '',
  maxPrice: searchParams.get('maxPrice') ?? '',
})

/** The empty filters do not go in the URL. */
export const toSearchParams = (filters: ProductFilterValues) => {
  return new URLSearchParams(Object.entries(filters).filter(([, value]) => value.trim() !== ''))
}
