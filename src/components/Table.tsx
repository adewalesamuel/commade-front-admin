import { Fragment } from 'react/jsx-runtime';
import type { TableAttribute, TableProps } from '../types';
import { useId, type PropsWithChildren } from 'react';
import { TableUI } from "./TableUI";
import { Utils } from '../utils';

export function Table<T>(props: TableProps<T>) {
    const {tableAttributes, tableData, tableActions, controllers} = props;
    const {handleReadClick, handleEditClick, handleDeleteClick} = controllers;

    return (
        <div className='table-responsive'>
            <table className="table">
                <TableHead tableAttributes={tableAttributes} 
                tableActions={tableActions}/>
                <tbody>
                    {tableData.map(
                        (rowData, index: number) => (
                            <Fragment key={index}>
                                <TableRow 
                                rowData={rowData} 
                                tableAttributes={tableAttributes}
                                tableActions={tableActions} 
                                handleReadClick={handleReadClick}
                                handleEditClick={handleEditClick} 
                                handleDeleteClick={handleDeleteClick}/>
                            </Fragment>
                        )
                    )}
                </tbody>
            </table>
        </div>
    )
}

function TableRow<T>(props: {
    rowData: T
    tableAttributes: TableAttribute,
    tableActions: string[],
    handleReadClick: ((e: React.MouseEvent<
            HTMLButtonElement, 
            MouseEvent
        >, 
        data: T) => void) | undefined
    handleEditClick: ((e: React.MouseEvent<
            HTMLButtonElement, 
            MouseEvent
        >, 
        data: T) => void) | undefined
    handleDeleteClick: ((e: React.MouseEvent<
            HTMLButtonElement, 
            MouseEvent
        >, 
        data: T) => void) | undefined
}) {
    const id = useId();

    return (
        <tr>
            {
                Object.keys(props.tableAttributes).map((key, i) => {
                    return (
                        <Fragment key={i}>
                            <TableCell attribute={key} value={props.rowData} 
                            index={i} tableAttributes={props.tableAttributes} />
                        </Fragment>
                    )
                })
            }
            <td key={id}>
                <TableActions 
                rowData={props.rowData} 
                tableActions={props.tableActions}
                handleReadClick={props.handleReadClick}
                handleEditClick={props.handleEditClick}
                handleDeleteClick={props.handleDeleteClick}/>
            </td>
        </tr>
    )
}

function TableActions<T>(props: {
    rowData: T
    tableActions: string[],
    handleReadClick: ((e: React.MouseEvent<
            HTMLButtonElement, 
            MouseEvent
        >, 
        data: T) => void) | undefined
    handleEditClick: ((e: React.MouseEvent<
            HTMLButtonElement, 
            MouseEvent
        >, 
        data: T) => void) | undefined
    handleDeleteClick: ((e: React.MouseEvent<
            HTMLButtonElement, 
            MouseEvent
        >, 
        data: T) => void) | undefined
}) {
    const [editId, readId, deleteId] = [useId(), useId(), useId()];
    const {ACTIONS} = useTable();

    return (
        <div className='d-flex align-items-center 
        justify-content-center gap-2'>
            {props.tableActions.map((action) => {
                switch (action) {
                    case ACTIONS.EDIT:
                        return (
                            <Fragment key={editId}>
                                <ActionButton 
                                type={ACTIONS.EDIT} 
                                data={props.rowData} 
                                handleClick={props.handleEditClick}>
                                    Modifier
                                </ActionButton>
                            </Fragment>
                        );
                    case ACTIONS.READ:
                        return (
                            <Fragment key={readId}>
                                <ActionButton 
                                type={ACTIONS.READ} 
                                data={props.rowData} 
                                handleClick={props.handleReadClick}>
                                    Voir
                                </ActionButton>
                            </Fragment>
                        );
                    case ACTIONS.DELETE:
                        return (
                            <Fragment key={deleteId}>
                                <ActionButton 
                                type={ACTIONS.DELETE} 
                                data={props.rowData} 
                                handleClick={props.handleDeleteClick}>
                                    Supprimer
                                </ActionButton>
                            </Fragment>
                        );;
                    default:
                        return null;
                }
            })}
        </div>
    )
}

const TableCell = (props: {
    attribute: string,
    value: unknown,
    index: number,
    tableAttributes: TableAttribute
}) => {
    const {getNestedValue} = useTable();
    const tableAttributeValue = props.tableAttributes[props.attribute];
    return (
        <td className={tableAttributeValue.tdClassName ?? ''} 
        key={props.index}>
            {tableAttributeValue.componentType ?
                <TableUI type={tableAttributeValue.componentType}>
                    {getNestedValue(props.attribute, props.value) as string}
                </TableUI> :
                getNestedValue(props.attribute, props.value) as string
            }
        </td>
    )
}

const TableHead = (props: {
    tableAttributes: TableAttribute
    tableActions: string[]
}) => {
    const {__} = Utils.String;
    return (
        <thead>
            <tr>
                {
                    Object.keys(props.tableAttributes)
                    .map((key, index) => {
                        return (
                            <th className={`${props.tableAttributes[key]
                                .thClassName ?? ''} whitespace-no-wrap`} 
                                key={index}>
                                {__(key)}
                            </th>
                        )
                    })
                }
                {props.tableActions.length > 0 && <th>Actions</th>}
            </tr>
        </thead>
    )
}

function ActionButton<T>(props: PropsWithChildren & {
    type: string,
    data: T,
    handleClick: ((e: React.MouseEvent<
            HTMLButtonElement, 
            MouseEvent
        >, 
        data: T) => void) | undefined
}) {
    const {ACTIONS} = useTable();
    const actionClassMap: Record<string, string> = {
        [ACTIONS.READ]: 'mx-1 btn btn-sm btn-info',
        [ACTIONS.EDIT]: 'mx-1 btn btn-sm btn-warning',
        [ACTIONS.DELETE]: 'mx-1 btn btn-sm btn-danger',
    }
    return (
        <button className={actionClassMap[props.type]} 
        onClick={e => props.handleClick ? 
        props.handleClick(e, props.data) : 
        null}> 
            {props.children}
        </button>
    )
}

const useTable = () => {
    const ACTIONS = {
        EDIT: 'edit',
        READ: 'read',
        DELETE: 'delete'
    } as const;

    const getNestedValue = (attributeName: string, valueObject: unknown) => {
        if (!attributeName || attributeName === '' || 
            !valueObject || valueObject === null) return;
    
        const valueObjectCopy = valueObject as Record<string, unknown>;
    
        if (typeof valueObject !== 'object' && valueObject !== undefined) 
            return valueObjectCopy[attributeName];
        if (valueObject instanceof Array) return String(valueObject);
    
        let value = null;
        const nestedAttributeKeys = getNestedAttributeKeys(attributeName);
    
        if (typeof nestedAttributeKeys === 'string') 
            return valueObjectCopy[attributeName];
        let currentObjectValue = valueObjectCopy;
        for (const key of nestedAttributeKeys as string[]) {
            currentObjectValue = currentObjectValue?.[key] as never;
            if (isValueParseable(currentObjectValue)) {
                value = currentObjectValue;
                break;
            }
        }
    
        return value;
    }
    
    const isValueParseable = (valueObject: unknown): boolean => {
        return (
            (typeof valueObject !== 'object' && valueObject !== null) ||
            valueObject instanceof Array
        )
    }
    
    const getNestedAttributeKeys = (attributeName: string): string[] | string  => {
        return (
            attributeName.includes('.') ?
            attributeName.split('.') :
            attributeName
        )
    }

    return {
        ACTIONS,
        getNestedAttributeKeys, 
        getNestedValue, 
        isValueParseable,
    }
}
