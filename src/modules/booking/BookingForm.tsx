
import { Link } from 'react-router-dom';
import { Utils } from '../../utils';
import type { BookingFormProps } from './types';

export function BookingForm(props: BookingFormProps) {
    const {__} = Utils.String;

    return (
        <form onSubmit={props.handleFormSubmit ?? null}>
            <div className='row'>
                <div className='col-12'>
                    <div className='form-group'>
                        <label htmlFor='full_name'>{__('full_name')}</label>
                        <input className='form-control' type='text' id='full_name' name='full_name' 
                        placeholder={__('full_name')} value={props.useBooking.full_name ?? ''}
                        disabled={props.isDisabled} onChange={ e => 
                            props.useBooking.setFull_name(e.target.value) ?? null}/>
                    </div>
                </div>
				<div className='col-12'>
                    <div className='form-group'>
                        <label htmlFor='email'>{__('email')}</label>
                        <input className='form-control' type='text' id='email' name='email' 
                        placeholder={__('email')} value={props.useBooking.email ?? ''}
                        disabled={props.isDisabled} onChange={ e => 
                            props.useBooking.setEmail(e.target.value) ?? null}/>
                    </div>
                </div>
				<div className='col-12'>
                    <div className='form-group'>
                        <label htmlFor='slot_id'>{__('slot_id')}</label>
                        <select className='select2 form-control' id='slot_id' name='slot_id' 
                        value={props.useBooking.slot_id ?? ''} disabled={props.isDisabled} 
                        onChange={ e => props.useBooking.setSlot_id(Number(e.target.value)) ?? null}>
                            <option hidden>{__("Choisissez une option")}</option>
                            {
                                props.slots.map((slot, index) => {
                                    return (<option key={index} value={slot.id}>
                                                {slot.date}:{slot.time}
                                            </option>)
                                })
                            }
                        </select>
                    </div>
                </div>
				
                <div className='d-flex col-12 align-items-center justify-content-end mt-3 gap-2'>
                    <Link to={`/bookings`} className='btn btn-light px-4'>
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