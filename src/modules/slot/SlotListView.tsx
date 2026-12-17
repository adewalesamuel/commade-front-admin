
import { useCallback, useEffect, useState, useRef, type MouseEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import type { ErrorObject, TableAttribute } from '../../types';
import { Utils } from '../../utils';
import { Components } from '../../components';
import { useError } from '../../hooks/useError';
import type SlotEntity from './SlotEntity';
import { SlotService } from './SlotService';

export function SlotListView() {
    const {__} = Utils.String;
    const tableAttributes: TableAttribute = {
        'date': {
            componentType: 'date-format'
        },
		'time': {},
		'is_available': {
            componentType: 'boolean'
        },
		
    }
    const tableActions = ['edit', 'delete'];
    
    const abortController = useRef(new AbortController());
    const errorHandler = useError();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const page = Number(searchParams.get('page') ?? 1);

    const [slots, setSlots] = useState<SlotEntity[]>([]);
    const [pageLength, setPageLength] = useState(1);
    const [isLoading, setIsLoading] = useState(true);

    const handleEditClick = (e: MouseEvent<HTMLButtonElement>, slot: SlotEntity) => {
        e.preventDefault();
        navigate(`/slots/${slot.id}/edit`);
    }
    const handleDeleteClick = async (e: MouseEvent<HTMLButtonElement>, slot: SlotEntity) => {
        e.preventDefault();
        if (!confirm(`${__("Voulez vous vraiment supprimer ce ")} ${__("slot")}`)) return;
        setSlots((slotList) => slotList.filter(
            slotItem => slotItem.id != slot.id
        ));
        
        await SlotService.destroy(slot.id, 
            abortController.current.signal);
    }

    const init = useCallback(async () => {
        try {
            const slotResponse = await SlotService.getAll(
                {page: page}, abortController.current.signal
            );
            const slotData = slotResponse.data as SlotEntity[];

            setSlots(slotData);
            setPageLength(slotResponse?.last_page ?? 1);
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
            setIsLoading(false);
        }
    }, [page]);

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
                    <h4>{__("Liste Slots")}</h4>
                </div>
            </div>
            <Components.Loader isLoading={isLoading}>
                <div className='d-flex align-items-center justify-content-end flex-wrap my-3'>
                    <Link className='btn btn-primary' to='/slots/create'>
                        {__("+ Ajouter slot")}
                    </Link>
                </div>
                <div className='card overflow-hidden'>
                    <div className='card-body p-0'>
                        <Components.Table controllers={{handleEditClick, handleDeleteClick}} 
                        tableAttributes={tableAttributes} tableActions={tableActions} 
                        tableData={slots}/>
                    </div>
                </div>

                <Components.Pagination pageLength={pageLength} page={page} />
            </Components.Loader>
        </>
    )
}
