
import { useCallback, useEffect, useState, useRef, type MouseEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { ErrorObject, TableAttribute } from '../../types';
import { Utils } from '../../utils';
import { Components } from '../../components';
import { useError } from '../../hooks/useError';
import type AdminEntity from './AdminEntity';
import { AdminService } from './AdminService';

export function AdminListView() {
    const {__} = Utils.String;
    const tableAttributes: TableAttribute = {
        'username': {},
		'email': {}
		
    }
    const tableActions: string[] = [];
    
    const abortController = useRef(new AbortController());
    const errorHandler = useError();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const page = Number(searchParams.get('page') ?? 1);

    const [admins, setAdmins] = useState<AdminEntity[]>([]);
    const [pageLength, setPageLength] = useState(1);
    const [isLoading, setIsLoading] = useState(true);

    const handleEditClick = (e: MouseEvent<HTMLButtonElement>, admin: AdminEntity) => {
        e.preventDefault();
        navigate(`/admins/${admin.id}/edit`);
    }
    const handleDeleteClick = async (e: MouseEvent<HTMLButtonElement>, admin: AdminEntity) => {
        e.preventDefault();
        if (!confirm(`${__("Voulez vous vraiment supprimer ce ")} ${__("admin")}`)) return;
        setAdmins((adminList) => adminList.filter(
            adminItem => adminItem.id != admin.id
        ));
        
        await AdminService.destroy(admin.id, 
            abortController.current.signal);
    }

    const init = useCallback(async () => {
        try {
            const adminResponse = await AdminService.getAll(
                {page: page}, abortController.current.signal
            );
            const adminData = adminResponse.data as AdminEntity[];

            setAdmins(adminData);
            setPageLength(adminResponse?.last_page ?? 1);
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
                    <h4>{__("Liste Admins")}</h4>
                </div>
            </div>
            <Components.Loader isLoading={isLoading}>
                <div className='card overflow-hidden'>
                    <div className='card-body p-0'>
                        <Components.Table controllers={{handleEditClick, handleDeleteClick}} 
                        tableAttributes={tableAttributes} tableActions={tableActions} 
                        tableData={admins}/>
                    </div>
                </div>

                <Components.Pagination pageLength={pageLength} page={page} />
            </Components.Loader>
        </>
    )
}
