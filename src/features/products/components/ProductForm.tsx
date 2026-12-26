import { useForm } from 'react-hook-form'
import { Button } from '@/components/atoms/Button'
import { Alert } from '@/components/molecules/Alert'
import { SelectField } from '@/components/molecules/SelectField'
import { TextareaField } from '@/components/molecules/TextareaField'
import { TextField } from '@/components/molecules/TextField'
import { showApiError } from '@/utils/showApiError'
import { requestNewProduct, requestProductChange, type Product } from '../api/productsApi'
import { categoryLabels } from '../utils/categories'
import { emptyProduct, productRules, toFormValues, toProductData, type ProductFormValues } from '../utils/productForm'

type ProductFormProps = Readonly<{
  /** The product to change. Without it, the form adds a new product. */
  product?: Product
  onSaved: (name: string) => void | Promise<void>
}>

export const ProductForm = ({ product, onSaved }: ProductFormProps) => {
  const { register, handleSubmit, setError, formState } = useForm<ProductFormValues>({
    defaultValues: product ? toFormValues(product) : emptyProduct,
  })
  const { errors, isSubmitting } = formState

  const onSubmit = async (values: ProductFormValues) => {
    const data = toProductData(values)

    try {
      await (product ? requestProductChange(product.id, data) : requestNewProduct(data))
    } catch (error) {
      showApiError(error, setError, ['name', 'description', 'price', 'category', 'stock', 'imageUrl'])
      return
    }

    await onSaved(data.name)
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-xl flex-col gap-6">
      {errors.root?.api && <Alert>{errors.root.api.message}</Alert>}
      <TextField label="Name" error={errors.name?.message} {...register('name', productRules.name)} />
      <TextareaField
        label="Description (optional)"
        error={errors.description?.message}
        {...register('description')}
      />
      <div className="grid grid-cols-2 items-start gap-4">
        <TextField
          label="Price"
          type="number"
          min={0}
          step={0.01}
          error={errors.price?.message}
          {...register('price', productRules.price)}
        />
        <TextField
          label="Stock"
          type="number"
          min={0}
          error={errors.stock?.message}
          {...register('stock', productRules.stock)}
        />
      </div>
      <SelectField label="Category" error={errors.category?.message} {...register('category', productRules.category)}>
        <option value="">Choose a category</option>
        {Object.entries(categoryLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </SelectField>
      <TextField
        label="Image URL (optional)"
        error={errors.imageUrl?.message}
        {...register('imageUrl', productRules.imageUrl)}
      />
      <div className="flex flex-wrap gap-4">
        <Button type="submit" isLoading={isSubmitting}>
          Save product
        </Button>
        <Button href="/admin/products" variant="secondary">
          Cancel
        </Button>
      </div>
    </form>
  )
}
