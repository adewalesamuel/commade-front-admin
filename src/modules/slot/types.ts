import type { BaseHook, FormProps, Response } from '../../types';
import type SlotEntity from './SlotEntity';

export type UseSlot = BaseHook & {
  date: string | undefined,
  time: string | undefined,
  is_available: boolean | undefined,
  
  setDate: (arg: string) => void,
	setTime: (arg: string) => void,
	setIs_available: (arg: boolean) => void,
	
  getSlot: (id: number, signal: AbortSignal) => Promise<Response<SlotEntity>>,
  createSlot: (signal: AbortSignal) => Promise<Response<SlotEntity>>,
  updateSlot: (id: number, signal: AbortSignal) => Promise<Response<SlotEntity>>,
  deleteSlot: (id: number, signal: AbortSignal) => Promise<Response<SlotEntity>>,
  fillSlot: (data: SlotEntity) => void,
  emptySlot: () => void,
}               

export type SlotFormProps = FormProps & {
  useSlot: UseSlot
}