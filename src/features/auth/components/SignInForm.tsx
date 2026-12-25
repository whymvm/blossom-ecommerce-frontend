import { useForm } from 'react-hook-form'
import { Button } from '@/components/atoms/Button'
import { Alert } from '@/components/molecules/Alert'
import { TextField } from '@/components/molecules/TextField'
import type { SignInValues } from '../api/authApi'
import { useAuth } from '../hooks/useAuth'
import { signInRules } from '../utils/rules'
import { showApiError } from '../utils/showApiError'

export const SignInForm = () => {
  const { signIn } = useAuth()
  const { register, handleSubmit, setError, formState } = useForm<SignInValues>()
  const { errors, isSubmitting } = formState

  const onSubmit = async (values: SignInValues) => {
    try {
      await signIn(values)
    } catch (error) {
      showApiError(error, setError, ['email', 'password'])
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {errors.root?.api && <Alert>{errors.root.api.message}</Alert>}
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email', signInRules.email)}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password', signInRules.password)}
      />
      <Button type="submit" isLoading={isSubmitting}>
        Sign in
      </Button>
    </form>
  )
}
