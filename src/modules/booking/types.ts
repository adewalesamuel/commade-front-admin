import type { BaseHook, FormProps, Response } from '../../types';
import type SlotEntity from '../slot/SlotEntity';
import type BookingEntity from './BookingEntity';

export type UseBooking = BaseHook & {
  full_name: string | undefined,
  email: string | undefined,
  slot_id: number | undefined,
  
  setFull_name: (arg: string) => void,
	setEmail: (arg: string) => void,
	setSlot_id: (arg: number) => void,
	
  getBooking: (id: number, signal: AbortSignal) => Promise<Response<BookingEntity>>,
  createBooking: (signal: AbortSignal) => Promise<Response<BookingEntity>>,
  updateBooking: (id: number, signal: AbortSignal) => Promise<Response<BookingEntity>>,
  deleteBooking: (id: number, signal: AbortSignal) => Promise<Response<BookingEntity>>,
  fillBooking: (data: BookingEntity) => void,
  emptyBooking: () => void,
}               

export type BookingFormProps = FormProps & {
  slots: SlotEntity[],
	setSlots: (arg: SlotEntity[]) => void,
	useBooking: UseBooking
}