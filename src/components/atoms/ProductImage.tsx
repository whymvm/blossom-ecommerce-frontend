import clsx from 'clsx'

type ProductImageProps = Readonly<{ name: string; className?: string }>

/** The API has no product photos, so this shows the first letter of the name. */
export const ProductImage = ({ name, className }: ProductImageProps) => {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        'flex aspect-square items-center justify-center rounded-tile bg-sand text-h3-mobile text-navy uppercase',
        className,
      )}
    >
      {name.charAt(0)}
    </div>
  )
}
