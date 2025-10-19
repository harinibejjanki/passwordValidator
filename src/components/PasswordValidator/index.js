// Write your code here
import {useState} from 'react'
import {
  AppContainer,
  PasswordContainer,
  Heading,
  Description,
  Input,
  ErrorMsg,
} from './styledComponents'

const PasswordValidator = () => {
  const [password, setPassword] = useState('')

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  const isValidPassword = password.length >= 8

  return (
    <AppContainer>
      <PasswordContainer>
        <Heading>Password Validator</Heading>
        {/* ✅ Fixed the text here */}
        <Description>Check how strong and secure is your password</Description>
        <Input
          type="password"
          placeholder="Enter the password"
          value={password}
          onChange={onChangePassword}
        />
        {!isValidPassword && (
          <ErrorMsg>Your password must be at least 8 characters</ErrorMsg>
        )}
      </PasswordContainer>
    </AppContainer>
  )
}

export default PasswordValidator
