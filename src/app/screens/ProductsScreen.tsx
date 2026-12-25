import { useSearchParams } from 'react-router'
import { ShopTemplate } from '@/components/templates/ShopTemplate'
import { ProductFilters } from '@/features/products/components/ProductFilters'
import { ProductResults } from '@/features/products/components/ProductResults'
import { readFilters, toSearchParams } from '@/features/products/utils/filters'
import { AppHeader } from '../AppHeader'

/** The filters live in the URL. The form writes them there, and the results read them from there. */
export const ProductsScreen = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.toString()

  return (
    <ShopTemplate
      header={<AppHeader />}
      banner={<img src="/images/banner.webp" alt="" className="h-32 w-full object-cover sm:h-56" />}
      title="Products"
      layout="aside-left"
    >
      <ProductFilters
        values={readFilters(searchParams)}
        onSearch={(filters) => setSearchParams(toSearchParams(filters))}
      />
      <ProductResults key={search} search={search} />
    </ShopTemplate>
  )
}
