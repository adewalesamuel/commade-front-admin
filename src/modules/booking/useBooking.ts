import { useState } from 'react';
import type { UseBooking } from './types';
import type BookingEntity from './BookingEntity';
import { BookingService } from './BookingService';

export const useBooking = (): UseBooking => {
    const [id, setId] = useState<number|undefined>();
	const [full_name, setFull_name] = useState<string|undefined>();
	const [email, setEmail] = useState<string|undefined>();
	const [slot_id, setSlot_id] = useState<number|undefined>();
	
    const [errors, setErrors] = useState([]);
    const [isDisabled, setIsDisabled] = useState(false);

    const getBooking = async (id: number, signal: AbortSignal) => {
        const response = await BookingService.getById(id, signal);
        
		fillBooking(response.data as BookingEntity);
		setIsDisabled(false);

		return response;
    }

    const createBooking = (signal: AbortSignal) => {
        const payload = {
            full_name,
		email,
		slot_id,
		
        };

        return BookingService.create(
            JSON.stringify(payload), signal
        );
    }
    const updateBooking = (id: number, signal: AbortSignal) => {
        const payload = {
            full_name,
		email,
		slot_id,
		
        };

        return BookingService.update(
        	id, JSON.stringify(payload), signal
        );
    }
    const deleteBooking = (id: number, signal: AbortSignal) => {
        return BookingService.destroy(id, signal);
    }
    const fillBooking = (booking: BookingEntity) => {
        setId(booking.id ?? undefined);
        setFull_name(booking.full_name ?? undefined);
		setEmail(booking.email ?? undefined);
		setSlot_id(booking.slot_id ?? undefined);
		
    }
    const emptyBooking = () => {
        setId(undefined);
        setFull_name(undefined);
		setEmail(undefined);
		setSlot_id(undefined);
		
    }

    return {
        id,
        full_name,
		email,
		slot_id,
		
        errors,
        isDisabled,
        setFull_name,
		setEmail,
		setSlot_id,
		
        setId,
        setErrors,
        setIsDisabled,
        getBooking,
        createBooking,
        updateBooking,
        deleteBooking,
        fillBooking,
        emptyBooking
    };
}