
import { useCallback, useEffect, useState, useRef, type SubmitEvent } from 'react';
import { useParams } from 'react-router-dom';
import type { ErrorObject } from '../../types';
import { Utils } from '../../utils';
import { Components } from '../../components';
import { useError } from '../../hooks/useError';
import { SlotService } from '../slot/SlotService';
import type SlotEntity from '../slot/SlotEntity';
import { BookingForm } from './BookingForm';
import { useBooking } from './useBooking';

export function BookingEditView() {
    const {__} = Utils.String;

    const abortController = useRef(new AbortController());
    const {id} = useParams();
    const errorHandler = useError();
    const _useBooking = useBooking();

    const [slots, setSlots] = useState<SlotEntity[]>([]);
	
    const handleFormSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        _useBooking.setIsDisabled(true);
        errorHandler.setErrorMessages([]);
        
        try {
            await _useBooking.updateBooking(
            	Number(id), abortController.current.signal
            );
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
            _useBooking.setIsDisabled(false);
        }
    }

    const init = useCallback(async () => {
        _useBooking.setIsDisabled(true);

        try {
            await _useBooking.getBooking(Number(id), abortController.current.signal);
            
            const slotResponse = await SlotService.getAll({page: ''}, abortController.current.signal);
			const slotData = slotResponse.data as SlotEntity[];
			setSlots(slotData);

			
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally{
            _useBooking.setIsDisabled(false);
        }
    }, [])

    useEffect(() => {
        init();
        return () => {
            abortController.current.abort();
            abortController.current = new AbortController();
        }
    }, [init])

    return (
        <>
            <div className='page-header'>
                <div className='page-title'>
                    <h4>{__("Modifier Booking")}</h4>
                </div>
            </div>
            <div className='row'>
                <div className='col-12 col-md-6'>
                    <div className='card'>
                        <div className='card-body'>
                            <Components.ErrorMessages>
                                {errorHandler.errorMessages}
                            </Components.ErrorMessages>
                            <BookingForm useBooking={_useBooking} 
                            isDisabled={_useBooking.isDisabled}
                            handleFormSubmit={handleFormSubmit}
                            slots={slots} setSlots={setSlots}
			
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
