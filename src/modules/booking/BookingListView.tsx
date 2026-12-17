
import { useCallback, useEffect, useState, useRef, type MouseEvent, type SubmitEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import type { ErrorObject, TableAttribute } from '../../types';
import { Utils } from '../../utils';
import { Components } from '../../components';
import { useError } from '../../hooks/useError';
import type BookingEntity from './BookingEntity';
import { BookingService } from './BookingService';
import { FiSearch } from 'react-icons/fi';

export function BookingListView() {
    const {__} = Utils.String;
    const tableAttributes: TableAttribute = {
        'full_name': {},
		'email': {},
        'slot.date': {
            componentType: 'date-format',
        },
        'slot.time': {},
		
    }
    const tableActions = ['edit', 'delete'];
    
    const abortController = useRef(new AbortController());
    const errorHandler = useError();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const page = Number(searchParams.get('page') ?? 1);
    const emailQuery = searchParams.get('email');

    const [email, setEmail] = useState<string|undefined>(undefined);
    const [bookings, setBookings] = useState<BookingEntity[]>([]);
    const [pageLength, setPageLength] = useState(1);
    const [isLoading, setIsLoading] = useState(true);

    const handleEditClick = (e: MouseEvent<HTMLButtonElement>, booking: BookingEntity) => {
        e.preventDefault();
        navigate(`/bookings/${booking.id}/edit`);
    }
    const handleDeleteClick = async (e: MouseEvent<HTMLButtonElement>, booking: BookingEntity) => {
        e.preventDefault();
        if (!confirm(`${__("Voulez vous vraiment supprimer ce ")} ${__("booking")}`)) return;
        setBookings((bookingList) => bookingList.filter(
            bookingItem => bookingItem.id != booking.id
        ));
        
        await BookingService.destroy(booking.id, 
            abortController.current.signal);
    }

    const handleSearchSubmit = (e: SubmitEvent) => {
        e.preventDefault();
        navigate(`/bookings?email=${email}`)
    }

    const init = useCallback(async () => {
        try {
            const bookingResponse = await BookingService.getAll(
                {
                    page: page,
                    email: email
                }, 
                abortController.current.signal
            );
            const bookingData = bookingResponse.data as BookingEntity[];

            setBookings(bookingData);
            setPageLength(bookingResponse?.last_page ?? 1);
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
            setIsLoading(false);
        }
    }, [page, emailQuery]);

    useEffect(() => {
        init();

        return () => {
            abortController.current.abort();
            abortController.current = new AbortController();
        }
    }, [init]);

    return (
        <>
            <div className='page-header'>
                <div className='page-title'>
                    <h4>{__("Liste Bookings")}</h4>
                </div>
            </div>
            <Components.Loader isLoading={isLoading}>
                <div className='d-flex align-items-center justify-content-between flex-wrap my-3'>
                    <form onSubmit={handleSearchSubmit}>
                        <div className='ro< d-flex align-items-center'>
                            <div className='form-group'>
                                <input className='form-control' type='text' id='email' name='email' 
                                placeholder={__('Recherchez par email')} value={email}
                                disabled={isLoading} onChange={ e => 
                                    setEmail(e.target.value) ?? null}/>
                            </div>
                            <button className='btn btn-primary ms-2' type="submit" 
                            disabled={isLoading}>
                                <FiSearch className='text-white'/>
                            </button>
                        </div>
                    </form>
                    <Link className='btn btn-primary' to='/bookings/create'>
                        {__("+ Ajouter booking")}
                    </Link>
                </div>
                <div className='card overflow-hidden'>
                    <div className='card-body p-0'>
                        <Components.Table controllers={{handleEditClick, handleDeleteClick}} 
                        tableAttributes={tableAttributes} tableActions={tableActions} 
                        tableData={bookings}/>
                    </div>
                </div>

                <Components.Pagination pageLength={pageLength} page={page} />
            </Components.Loader>
        </>
    )
}
