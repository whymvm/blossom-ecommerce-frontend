import { useForm } from 'react-hook-form'
import { Button } from '@/components/atoms/Button'
import { SelectField } from '@/components/molecules/SelectField'
import { TextField } from '@/components/molecules/TextField'
import { categoryLabels } from '../utils/categories'
import { noFilters, type ProductFilterValues } from '../utils/filters'

type ProductFiltersProps = Readonly<{
  /** The filters in use. When they change, for example with the back button, the form changes too. */
  values: ProductFilterValues
  onSearch: (values: ProductFilterValues) => void
}>

const isPriceRange = (maxPrice: string, { minPrice }: ProductFilterValues) => {
  return maxPrice === '' || Number(maxPrice) >= Number(minPrice) || 'Use a number that is not less than the min price'
}

/** The products change only when the user sends the form, not with each key. */
export const ProductFilters = ({ values, onSearch }: ProductFiltersProps) => {
  const { register, handleSubmit, reset, formState } = useForm<ProductFilterValues>({ values })

  const clear = () => {
    reset(noFilters)
    onSearch(noFilters)
  }

  return (
    <search aria-label="Product filters">
      <form onSubmit={handleSubmit(onSearch)} className="flex flex-col gap-4">
        <TextField label="Name" type="search" {...register('name')} />
        <SelectField label="Category" {...register('category')}>
          <option value="">All categories</option>
          {Object.entries(categoryLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Min price" type="number" min={0} step={0.01} {...register('minPrice')} />
          <TextField
            label="Max price"
            type="number"
            min={0}
            step={0.01}
            error={formState.errors.maxPrice?.message}
            {...register('maxPrice', { validate: isPriceRange })}
          />
        </div>
        <Button type="submit">Search</Button>
        <Button variant="secondary" onClick={clear}>
          Clear filters
        </Button>
      </form>
    </search>
  )
}
