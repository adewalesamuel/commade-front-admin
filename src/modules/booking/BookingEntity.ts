import type BaseEntity from '../../interfaces';

export default interface BookingEntity extends BaseEntity {
  full_name: string,
  email: string,
  slot_id: number,
  
}