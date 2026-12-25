import { Button } from '@/components/atoms/Button'
import { SelectField } from '@/components/molecules/SelectField'
import { TextField } from '@/components/molecules/TextField'

/** Text, as the inputs give it. An empty text means "no filter". */
export type ProductFilterValues = Readonly<{
  name: string
  category: string
  minPrice: string
  maxPrice: string
}>

type ProductFiltersProps = Readonly<{
  values: ProductFilterValues
  categories: readonly Readonly<{ value: string; label: string }>[]
  priceError?: string
  onChange: (values: ProductFilterValues) => void
  onClear: () => void
}>

export const ProductFilters = ({ values, categories, priceError, onChange, onClear }: ProductFiltersProps) => {
  return (
    <search aria-label="Product filters" className="flex flex-col gap-4">
      <TextField
        label="Name"
        type="search"
        value={values.name}
        onChange={(event) => onChange({ ...values, name: event.target.value })}
      />
      <SelectField
        label="Category"
        value={values.category}
        onChange={(event) => onChange({ ...values, category: event.target.value })}
      >
        <option value="">All categories</option>
        {categories.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </SelectField>
      <div className="grid grid-cols-2 gap-4">
        <TextField
          label="Min price"
          type="number"
          min={0}
          value={values.minPrice}
          onChange={(event) => onChange({ ...values, minPrice: event.target.value })}
        />
        <TextField
          label="Max price"
          type="number"
          min={0}
          value={values.maxPrice}
          error={priceError}
          onChange={(event) => onChange({ ...values, maxPrice: event.target.value })}
        />
      </div>
      <Button variant="secondary" onClick={onClear}>
        Clear filters
      </Button>
    </search>
  )
}
