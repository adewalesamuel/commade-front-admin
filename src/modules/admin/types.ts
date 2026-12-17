import type { BaseHook, FormProps, Response } from '../../types';
import type AdminEntity from './AdminEntity';

export type UseAdmin = BaseHook & {
  username: string | undefined,
  email: string | undefined,
  password: string | undefined,
  
  setUsername: (arg: string) => void,
	setEmail: (arg: string) => void,
	setPassword: (arg: string) => void,
	
  getAdmin: (id: number, signal: AbortSignal) => Promise<Response<AdminEntity>>,
  createAdmin: (signal: AbortSignal) => Promise<Response<AdminEntity>>,
  updateAdmin: (id: number, signal: AbortSignal) => Promise<Response<AdminEntity>>,
  deleteAdmin: (id: number, signal: AbortSignal) => Promise<Response<AdminEntity>>,
  fillAdmin: (data: AdminEntity) => void,
  emptyAdmin: () => void,
}               

export type AdminFormProps = FormProps & {
  useAdmin: UseAdmin
}