
import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ErrorObject } from '../../types';
import { useError } from '../../hooks/useError';
import { Components } from '../../components';
import { Services } from '../../services';
import { LoginForm } from './LoginForm';
import { Utils } from '../../utils';
import type AdminEntity from '../admin/AdminEntity';
import { AuthLayout } from '../../layouts/AuthLayout';

export function LoginView() {
    const abortController = new AbortController();

    const navigate = useNavigate();
    const errorHandler = useError();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isDisabled, setIsDisabled] = useState(false);

    
    const handleFormSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        setIsDisabled(true);
        errorHandler.setErrorMessages([]);
        
        try {
            const loginResponse = await Services.AuthService.login(
                JSON.stringify({email,password}), 
                abortController.signal
            )

            await Utils.Auth.setSessionToken(loginResponse.token as string)
            await Utils.Auth.setUser(loginResponse.data as AdminEntity)

            navigate('/', {replace: true});
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
            setIsDisabled(false);
        }
    }

    return (
        <AuthLayout>
            <div className="container d-flex align-items-center justify-content-center min-vh-100">
                <div className="row w-100 justify-content-center">
                    <div className="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">
                            <h2 className="text-center mb-4">Connexion Admin</h2>
                            <Components.ErrorMessages>
                                {errorHandler.errorMessages}
                            </Components.ErrorMessages>
                            <LoginForm email={email} password={password}
                            setEmail={setEmail} setPassword={setPassword}
                            isDisabled={isDisabled} handleFormSubmit={handleFormSubmit}/>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}
