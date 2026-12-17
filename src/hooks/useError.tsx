import { useEffect, useState } from 'react';
import { Utils } from '../utils';
import { useNavigate } from 'react-router-dom';
import type { ErrorObject, UseError } from '../types';

export function useError(): UseError {
    const navigate = useNavigate();

    const [error, setError] = useState<ErrorObject>();
    const [errorMessages, setErrorMessages] = useState<string[]>([]);

    useEffect(() => {

        const handle = async () => {
        const ERROR_TYPES = ['Aborted', 'AbortError'];

        if (!error) {return;}

        if ('status' in error && error.status === 401) {
            await Utils.Auth.removeSessionToken();
            return navigate('/login');
        }
        if ('message' in error) {
            const errorMessage = error?.message as string;
            if (
                ERROR_TYPES.includes(errorMessage) || 
                ERROR_TYPES.includes((error as Error).name as string)
            ) {
                return;
            }
            setErrorMessages([errorMessage]);
        }
        if (!('messages' in error)) {return;}
        
        const messages = await error.messages as string[];
        setErrorMessages(messages);
    };

        handle();
    }, [error, navigate])

    return {
        setError,
        setErrorMessages,
        errorMessages,
    }
}