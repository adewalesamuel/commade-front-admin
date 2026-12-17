
import { useCallback, useEffect, useRef, type SubmitEvent } from 'react';
import { useParams } from 'react-router-dom';
import type { ErrorObject } from '../../types';
import { Utils } from '../../utils';
import { Components } from '../../components';
import { useError } from '../../hooks/useError';
import { SlotForm } from './SlotForm';
import { useSlot } from './useSlot';

export function SlotEditView() {
    const {__} = Utils.String;

    const abortController = useRef(new AbortController());
    const {id} = useParams();
    const errorHandler = useError();
    const _useSlot = useSlot();

    
    const handleFormSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        _useSlot.setIsDisabled(true);
        errorHandler.setErrorMessages([]);
        
        try {
            await _useSlot.updateSlot(
            	Number(id), abortController.current.signal
            );
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
            _useSlot.setIsDisabled(false);
        }
    }

    const init = useCallback(async () => {
        _useSlot.setIsDisabled(true);

        try {
            await _useSlot.getSlot(Number(id), abortController.current.signal);
            
            
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally{
            _useSlot.setIsDisabled(false);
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
                    <h4>{__("Modifier Slot")}</h4>
                </div>
            </div>
            <div className='row'>
                <div className='col-12 col-md-6'>
                    <div className='card'>
                        <div className='card-body'>
                            <Components.ErrorMessages>
                                {errorHandler.errorMessages}
                            </Components.ErrorMessages>
                            <SlotForm useSlot={_useSlot} 
                            isDisabled={_useSlot.isDisabled}
                            handleFormSubmit={handleFormSubmit}
                            
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
