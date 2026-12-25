const MAX_TEXT_LENGTH = 255
const MIN_PASSWORD_LENGTH = 8
const MAX_PASSWORD_BYTES = 72
const EMAIL = /^[^@\s]+@[^@\s.]+(\.[^@\s.]+)+$/

const maxLength = { value: MAX_TEXT_LENGTH, message: `Use ${MAX_TEXT_LENGTH} characters or less` }

const required = (message: string) => (value: string) => value.trim() !== '' || message

const fitsInBytes = (password: string) => {
  return new TextEncoder().encode(password).length <= MAX_PASSWORD_BYTES || 'This password is too long'
}

const emailRequired = required('Write your email')
const passwordRequired = required('Write your password')

/** The same rules as the API, so the user sees the problem before the form is sent. */
export const signUpRules = {
  name: { maxLength, validate: required('Write your name') },
  email: {
    maxLength,
    validate: { required: emailRequired, form: (email: string) => EMAIL.test(email) || 'Write a valid email' },
  },
  password: {
    minLength: { value: MIN_PASSWORD_LENGTH, message: `Use ${MIN_PASSWORD_LENGTH} characters or more` },
    validate: { required: passwordRequired, fitsInBytes },
  },
}

export const signInRules = {
  email: { validate: emailRequired },
  password: { validate: passwordRequired },
}
