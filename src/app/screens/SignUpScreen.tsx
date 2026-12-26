import { useLocation } from 'react-router'
import { Text } from '@/components/atoms/Text'
import { TextLink } from '@/components/atoms/TextLink'
import { AuthTemplate } from '@/components/templates/AuthTemplate'
import { SignUpForm } from '@/features/auth/components/SignUpForm'

export const SignUpScreen = () => {
  const { state } = useLocation()

  return (
    <AuthTemplate
      title="Sign up"
      footer={
        <Text>
          Do you have an account?{' '}
          <TextLink href="/sign-in" state={state}>
            Sign in
          </TextLink>
        </Text>
      }
    >
      <SignUpForm />
    </AuthTemplate>
  )
}
