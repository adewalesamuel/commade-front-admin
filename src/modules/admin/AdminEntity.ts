import type BaseEntity from '../../interfaces';

export default interface AdminEntity extends BaseEntity {
  username: string,
  email: string,
  password: string,
  
}