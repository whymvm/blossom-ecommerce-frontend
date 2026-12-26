import clsx from 'clsx'
import { useState } from 'react'

type ProductImageProps = Readonly<{ name: string; imageUrl?: string | null; className?: string }>

/** Shows the photo. With no photo, or when it does not load, it shows the first letter of the name. */
export const ProductImage = ({ name, imageUrl, className }: ProductImageProps) => {
  const [failedUrl, setFailedUrl] = useState<string>()
  const hasPhoto = imageUrl && imageUrl !== failedUrl

  // The box is always a square, so the page does not move when the photo arrives.
  return (
    <div
      className={clsx(
        'flex aspect-square items-center justify-center overflow-hidden rounded-tile bg-sand text-h3-mobile text-navy uppercase',
        className,
      )}
    >
      {hasPhoto ? (
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          onError={() => setFailedUrl(imageUrl)}
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{name.charAt(0)}</span>
      )}
    </div>
  )
}
