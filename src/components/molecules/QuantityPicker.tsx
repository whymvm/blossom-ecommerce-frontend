import { Button } from '@headlessui/react'

type QuantityPickerProps = Readonly<{
  /** The product name, for screen readers. */
  label: string
  value: number
  /** The stock of the product. */
  max: number
  onChange: (value: number) => void
}>

const buttonClasses =
  'size-10 cursor-pointer rounded-full text-base font-semibold text-navy data-disabled:cursor-not-allowed data-disabled:opacity-40 data-focus:outline-2 data-focus:outline-coral data-hover:bg-gray-200'

export const QuantityPicker = ({ label, value, max, onChange }: QuantityPickerProps) => {
  return (
    <fieldset aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-full bg-gray-100">
      <Button
        aria-label="Remove one"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={buttonClasses}
      >
        −
      </Button>
      <output className="min-w-8 text-center text-sm font-semibold">{value}</output>
      <Button aria-label="Add one" disabled={value >= max} onClick={() => onChange(value + 1)} className={buttonClasses}>
        +
      </Button>
    </fieldset>
  )
}
