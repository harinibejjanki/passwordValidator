// Style your elements here
import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #24263c;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const PasswordContainer = styled.div`
  background-color: #383a4e;
  box-shadow: 0px 4px 16px 0px #434451;
  border-radius: 10px;
  padding: 40px 30px;
  width: 90%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  font-size: 26px;
  color: #f8fafc;
  margin-bottom: 12px;
  text-align: center;
`

export const Description = styled.p`
  font-family: 'Roboto';
  color: #edeeff;
  font-size: 14px;
  text-align: center;
  margin-bottom: 20px;
`

export const Input = styled.input`
  width: 100%;
  border: none;
  outline: none;
  background-color: #edeeff;
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 14px;
  margin-bottom: 10px;
`

export const ErrorMsg = styled.p`
  font-family: 'Roboto';
  font-size: 12px;
  color: #ef4444;
  margin-top: 0;
  text-align: center;
`
