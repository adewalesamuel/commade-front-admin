import { FaCircleCheck, FaCircleXmark } from 'react-icons/fa6';
import type { CurrencyStyle, TableComponentType, TableUIProps } from '../types';
import { Utils } from '../utils';

export function TableUI(props: TableUIProps) {
    const getComponentFromType = (type: TableComponentType) => {
        switch (type) {
            case 'status':
                return <StatusUI data={String(props.children)} />;
            case 'date-format':
                return (<DateFormatUI date={new Date(props.children as string)} />)
            case 'currency':
                return (
                <CurrencyFormatUI amount={Number(props.children)} style={'decimal'} />
            )
            case 'constant':
                return <ConstantUI data={String(props.children)} />
            case 'boolean':
                return <ActiveUI data={Boolean(props.children)} />
            default:
                return <span>No content</span>
        }
    }
    return getComponentFromType(props.type)
}

export function StatusUI({data}: {data: string}) {
    const classNameMap: Record<string, string> = {
        'pending': 'warning',
    }
    const currentContent = String(data).toLowerCase();
    const getClassName = () => classNameMap[currentContent];
    
    return (
        <span className={`rounded-pill badge bg-${getClassName()}`}>
            {data}
        </span>
    )
}

export function CurrencyFormatUI( 
    {amount, style}: {amount: number, style: CurrencyStyle}) {
    return Utils.Number.toCurrency(amount, style)
}

export function ConstantUI({data}: {data: string}) {
    return (
        <span style={{textTransform: 'capitalize'}}>
            {data.replaceAll('_', ' ').toLowerCase()}
        </span>
    )
}

function DateFormatUI({date}: {date: Date}) {
    return Utils.Date.styleDate(date)
}

export function ActiveUI({data}: {data: boolean}) {
    return (
        <>
            {data === true ?
                <FaCircleCheck className='text-success' />
                : <FaCircleXmark className='text-danger'/>
            }
        </>
    )
}
