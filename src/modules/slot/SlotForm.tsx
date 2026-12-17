
import { Link } from 'react-router-dom';
import { Utils } from '../../utils';
import type { SlotFormProps } from './types';

export function SlotForm(props: SlotFormProps) {
    const {__} = Utils.String;

    return (
        <form onSubmit={props.handleFormSubmit ?? null}>
            <div className='row'>
                <div className='col-12'>
                    <div className='form-group'>
                        <label htmlFor='date'>{__('date')}</label>
                        <input className='form-control' type='date' id='date' name='date' 
                        placeholder={__('date')} value={props.useSlot.date ?? ''}
                        disabled={props.isDisabled} onChange={ e => 
                            props.useSlot.setDate(e.target.value) ?? null}/>
                    </div>
                </div>
				<div className='col-12'>
                    <div className='form-group'>
                        <label htmlFor='time'>{__('time')}</label>
                        <input className='form-control' type='time' id='time' name='time' 
                        placeholder={__('time')} value={props.useSlot.time ?? ''}
                        disabled={props.isDisabled} onChange={ e => 
                            props.useSlot.setTime(e.target.value) ?? null}/>
                    </div>
                </div>
				<div className='col-12'>
                    <div className="form-check">
                        <input className='form-check-input' type='checkbox' id='is_available' name='is_available' 
                        placeholder={__('is_available')} checked={props.useSlot.is_available}
                        value={Number(props.useSlot.is_available)}
                        disabled={props.isDisabled} onChange={ () => 
                            props.useSlot.setIs_available(!props.useSlot.is_available)}/>
                        <label htmlFor='is_available'>{__('is_available')}</label>
                    </div>
                </div>
				
                <div className='d-flex col-12 align-items-center justify-content-end mt-3 gap-2'>
                    <Link to={`/slots`} className='btn btn-light px-4'>
                        {__("Retour")}
                    </Link>
                    <button disabled={props.isDisabled ?? false} type='submit' 
                    className='btn btn-primary'>
                        {props.isDisabled ? __("Chargement...") :  __("Enregistrer")}
                    </button>
                </div>
            </div>
        </form>
    )
}