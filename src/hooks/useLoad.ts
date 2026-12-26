import { useEffect, useState } from 'react'
import { ApiError } from '@/lib/apiClient'

export type LoadState<Data> = Readonly<
  { status: 'loading' } | { status: 'error'; error: ApiError } | { status: 'success'; data: Data }
>

/**
 * Loads data when the component opens. `load` must be a function from outside the component.
 * When `input` changes, give the component a new `key`, so it starts again with `loading`.
 */
export const useLoad = <Data>(load: (input: string) => Promise<Data>, input: string) => {
  const [state, setState] = useState<LoadState<Data>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    let isOld = false

    const showData = (data: Data) => {
      if (!isOld) setState({ status: 'success', data })
    }

    const showError = (error: unknown) => {
      if (!(error instanceof ApiError)) throw error
      if (!isOld) setState({ status: 'error', error })
    }

    load(input).then(showData, showError)

    // An answer that arrives late is ignored.
    return () => {
      isOld = true
    }
  }, [load, input, attempt])

  const retry = () => {
    setState({ status: 'loading' })
    setAttempt(attempt + 1)
  }

  return { state, retry }
}
