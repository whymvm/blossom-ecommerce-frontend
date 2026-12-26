import { useLocation } from 'react-router'
import { Text } from '@/components/atoms/Text'
import { TextLink } from '@/components/atoms/TextLink'
import { AuthTemplate } from '@/components/templates/AuthTemplate'
import { SignInForm } from '@/features/auth/components/SignInForm'

export const SignInScreen = () => {
  const { state } = useLocation()

  return (
    <AuthTemplate
      title="Sign in"
      footer={
        <Text>
          New here?{' '}
          <TextLink href="/sign-up" state={state}>
            Sign up
          </TextLink>
        </Text>
      }
    >
      <SignInForm />
    </AuthTemplate>
  )
}
