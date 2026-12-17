import { useState } from 'react';
import type { UseSlot } from './types';
import type SlotEntity from './SlotEntity';
import { SlotService } from './SlotService';

export const useSlot = (): UseSlot => {
    const [id, setId] = useState<number|undefined>();
	const [date, setDate] = useState<string|undefined>();
	const [time, setTime] = useState<string|undefined>();
	const [is_available, setIs_available] = useState<boolean|undefined>(false);
	
    const [errors, setErrors] = useState([]);
    const [isDisabled, setIsDisabled] = useState(false);

    const getSlot = async (id: number, signal: AbortSignal) => {
        const response = await SlotService.getById(id, signal);
        
		fillSlot(response.data as SlotEntity);
		setIsDisabled(false);

		return response;
    }

    const createSlot = (signal: AbortSignal) => {
        const payload = {
            date,
		time,
		is_available,
		
        };

        return SlotService.create(
            JSON.stringify(payload), signal
        );
    }
    const updateSlot = (id: number, signal: AbortSignal) => {
        const payload = {
            date,
		time,
		is_available,
		
        };

        return SlotService.update(
        	id, JSON.stringify(payload), signal
        );
    }
    const deleteSlot = (id: number, signal: AbortSignal) => {
        return SlotService.destroy(id, signal);
    }
    const fillSlot = (slot: SlotEntity) => {
        setId(slot.id ?? undefined);
        setDate(slot.date ?? undefined);
		setTime(slot.time ?? undefined);
		setIs_available(slot.is_available ?? false);
		
    }
    const emptySlot = () => {
        setId(undefined);
        setDate(undefined);
		setTime(undefined);
		setIs_available(false);
		
    }

    return {
        id,
        date,
		time,
		is_available,
		
        errors,
        isDisabled,
        setDate,
		setTime,
		setIs_available,
		
        setId,
        setErrors,
        setIsDisabled,
        getSlot,
        createSlot,
        updateSlot,
        deleteSlot,
        fillSlot,
        emptySlot
    };
}