import { useState } from 'react'
import { ConfirmDialog } from '@/components/molecules/ConfirmDialog'
import { ApiError } from '@/lib/apiClient'
import { requestProductDelete, type Product } from '../api/productsApi'

/** One state at a time: a delete cannot be `sending` and have an error together. */
type DeleteState = Readonly<{ status: 'idle' } | { status: 'sending' } | { status: 'failed'; message: string }>

type DeleteProductDialogProps = Readonly<{
  product: Product
  onCancel: () => void
  onDeleted: (name: string) => void
}>

export const DeleteProductDialog = ({ product, onCancel, onDeleted }: DeleteProductDialogProps) => {
  const { id, name } = product
  const [state, setState] = useState<DeleteState>({ status: 'idle' })

  const deleteProduct = async () => {
    setState({ status: 'sending' })

    try {
      await requestProductDelete(id)
    } catch (error) {
      if (!(error instanceof ApiError)) throw error

      // When another admin deleted it first, the product is gone too. All other errors stay in the dialog.
      if (error.code !== 'PRODUCT_NOT_FOUND') {
        const isInUse = error.code === 'PRODUCT_IN_USE'
        const message = isInUse ? 'This product is in an order, so you cannot delete it.' : error.message
        setState({ status: 'failed', message })
        return
      }
    }

    onDeleted(name)
  }

  return (
    <ConfirmDialog
      title={`Delete ${name}?`}
      confirmLabel="Delete"
      isLoading={state.status === 'sending'}
      error={state.status === 'failed' ? state.message : undefined}
      onConfirm={deleteProduct}
      onCancel={onCancel}
    >
      The product leaves the shop. You cannot undo this.
    </ConfirmDialog>
  )
}
