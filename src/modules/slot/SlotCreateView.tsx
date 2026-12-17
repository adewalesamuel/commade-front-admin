
import { useCallback, useEffect, useRef, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ErrorObject } from '../../types';
import { Utils } from '../../utils';
import { Components } from '../../components';
import { useError } from '../../hooks/useError';
import { SlotForm } from './SlotForm';
import { useSlot } from './useSlot';

export function SlotCreateView() {
    const {__} = Utils.String;

    const abortController = useRef(new AbortController());
    const navigate = useNavigate();
    const errorHandler = useError();
    const _useSlot = useSlot();

    
    const handleFormSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        _useSlot.setIsDisabled(true);
        errorHandler.setErrorMessages([]);
        
        try {
            await _useSlot.createSlot(abortController.current.signal);

            navigate('/slots');
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
            _useSlot.setIsDisabled(false);
        }
    }

    const init = useCallback(async () => {
        _useSlot.setIsDisabled(true);

        try {
            //
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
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
                    <h4>{__("Créer Slot")}</h4>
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
