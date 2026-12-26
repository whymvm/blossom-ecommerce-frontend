import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import type { ReactNode } from 'react'
import { Button } from '@/components/atoms/Button'
import { Heading } from '@/components/atoms/Heading'
import { Text } from '@/components/atoms/Text'
import { Alert } from './Alert'

type ConfirmDialogProps = Readonly<{
  title: string
  children: ReactNode
  confirmLabel: string
  isLoading?: boolean
  error?: string
  onConfirm: () => void
  onCancel: () => void
}>

/** For an action that the user cannot undo. It is open while it is on the page. The focus starts on "Cancel". */
export const ConfirmDialog = (props: ConfirmDialogProps) => {
  const { title, children, confirmLabel, isLoading = false, error, onConfirm, onCancel } = props

  /** The Escape key and a click outside also close it, but not while the action is on its way. */
  const close = () => {
    if (!isLoading) onCancel()
  }

  return (
    <Dialog open onClose={close} role="alertdialog" className="relative z-20">
      <DialogBackdrop className="fixed inset-0 bg-navy/40" />
      <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-6">
        <DialogPanel className="flex w-full max-w-md flex-col gap-6 rounded-panel bg-white p-6 shadow-panel">
          <DialogTitle as={Heading} level={2} size={3} className="wrap-anywhere">
            {title}
          </DialogTitle>
          <Description as={Text} size="base">
            {children}
          </Description>
          {error && <Alert>{error}</Alert>}
          <div className="flex flex-wrap justify-end gap-4">
            <Button variant="secondary" autoFocus disabled={isLoading} onClick={onCancel}>
              Cancel
            </Button>
            <Button variant="danger" isLoading={isLoading} onClick={onConfirm}>
              {confirmLabel}
            </Button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
