import type BaseEntity from '../../interfaces';

export default interface SlotEntity extends BaseEntity {
  date: string,
  time: string,
  is_available: boolean,
  
}