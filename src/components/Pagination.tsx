import { Link, useLocation } from 'react-router-dom';
import { TbChevronLeft, TbChevronRight } from 'react-icons/tb';
import type { PaginationElementProps } from '../types';

export function Pagination(props: PaginationElementProps){
    const location = useLocation();

    const hasPrevPage = () => props.page > 1;
    const hasNextPage = () => props.page < props.pageLength;
    const isCurrentPage = (index: number) => props.page === index + 1;
    const getArrayFromPageLength = () => Array(props.pageLength).fill(0);
    const getPrevPage = () => hasPrevPage() ? props.page - 1 : props.page;
    const getNextPage = () => hasNextPage() ? props.page + 1 : props.page;

    const getSearchParams = (activePage: number) => {
        const searchParams = new URLSearchParams(location.search);
        searchParams.set('page', String(activePage));
        return searchParams.toString();
    }
    
    return(
        <div className='pagination-wrapper'>
            <ul className='pagination pagination-circle mg-b-0 align-items-center 
            justify-content-center'>
                <li className='page-item'>
                    <Link className='page-link border-0 px-2' 
                    to={`?${getSearchParams(getPrevPage())}`}>
                        <TbChevronLeft size={18} />
                    </Link>
                </li>
                {getArrayFromPageLength().map((_item, index) => {
                return (
                    <li className={`page-item ${isCurrentPage(index) ? 
                    'active' : ''}`} key={index}>
                        <Link className='page-link rounded border-0' 
                        to={`?${getSearchParams(index + 1)}`}>
                            {index + 1}
                        </Link>
                    </li>)
                })}
                <li className='page-item'>
                    <Link className='page-link border-0 px-2' 
                    to={`?${getSearchParams(getNextPage())}`}>
                        <TbChevronRight size={18} />
                    </Link>
                </li>
            </ul>
        </div>
    )
}