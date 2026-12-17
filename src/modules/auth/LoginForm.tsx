
import { Utils } from '../../utils';
import type { AuthFormProps } from './types';

export function LoginForm(props: AuthFormProps) {
    const {__} = Utils.String;

    return (
        <form onSubmit={props.handleFormSubmit ?? null}>
            <div className='row'>
                
				<div className='col-12'>
                    <div className='form-group'>
                        <label htmlFor='email'>{__('email')}</label>
                        <input className='form-control' type='text' id='email' name='email' 
                        placeholder={__('email')} value={props.email ?? ''}
                        disabled={props.isDisabled} onChange={ e => 
                            props.setEmail(e.target.value) ?? null}/>
                    </div>
                </div>
				
				<div className='col-12'>
                    <div className='form-group'>
                        <label htmlFor='password'>{__('password')}</label>
                        <input className='form-control' type='password' id='password' name='password' 
                        placeholder={__('password')} value={props.password ?? ''}
                        disabled={props.isDisabled} onChange={ e => 
                            props.setPassword(e.target.value) ?? null}/>
                    </div>
                </div>
				
                <div className='col-12 text-right mt-4'>
                    <button disabled={props.isDisabled ?? false} type='submit' 
                    className='btn btn-primary w-100'>
                        {props.isDisabled ? 'Chargement...' :  'Se connecter'}
                    </button>
                </div>
            </div>
        </form>
    )
}