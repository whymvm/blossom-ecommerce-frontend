import { useForm } from 'react-hook-form'
import { Button } from '@/components/atoms/Button'
import { Alert } from '@/components/molecules/Alert'
import { TextField } from '@/components/molecules/TextField'
import { requestSignUp, type SignUpValues } from '../api/authApi'
import { useAuth } from '../hooks/useAuth'
import { signUpRules } from '../utils/rules'
import { showApiError } from '../utils/showApiError'

export const SignUpForm = () => {
  const { signIn } = useAuth()
  const { register, handleSubmit, setError, formState } = useForm<SignUpValues>()
  const { errors, isSubmitting } = formState

  /** The sign up gives no token, so the new user signs in with the same data. */
  const onSubmit = async ({ name, email, password }: SignUpValues) => {
    try {
      await requestSignUp({ name, email, password })
    } catch (error) {
      showApiError(error, setError, ['name', 'email', 'password'])
      return
    }

    try {
      await signIn({ email, password })
    } catch {
      setError('root.api', { message: 'Your account is ready. Go to sign in.' })
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {errors.root?.api && <Alert>{errors.root.api.message}</Alert>}
      <TextField
        label="Name"
        autoComplete="name"
        error={errors.name?.message}
        {...register('name', signUpRules.name)}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email', signUpRules.email)}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password', signUpRules.password)}
      />
      <Button type="submit" isLoading={isSubmitting}>
        Sign up
      </Button>
    </form>
  )
}
