import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import { ApiError } from '@/lib/apiClient'

/** Puts each error of the API next to its field. An error with no field in this form goes above the form. */
export const showApiError = <Values extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<Values>,
  formFields: readonly Path<Values>[],
) => {
  if (!(error instanceof ApiError)) throw error

  const messages = error.code === 'EMAIL_ALREADY_IN_USE' ? { email: error.message } : error.fields
  const invalidFields = formFields.filter((field) => field in messages)
  const hasOtherErrors = Object.keys(messages).length > invalidFields.length

  invalidFields.forEach((field, index) => {
    setError(field, { message: messages[field] }, { shouldFocus: index === 0 })
  })

  if (invalidFields.length === 0 || hasOtherErrors) {
    setError('root.api', { message: error.message })
  }
}
