import type { FormProps } from '../../types'; 

export type AuthFormProps = FormProps & {
  email: string,
  password: string,
  setEmail: (arg: string) => void,
  setPassword: (arg: string) => void,
}