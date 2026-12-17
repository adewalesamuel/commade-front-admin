import type { 
    DetailedHTMLProps, 
    HTMLAttributes, 
    ClassAttributes, 
    PropsWithChildren, 
    JSX, 
    MouseEvent, 
    SubmitEvent, 
    ButtonHTMLAttributes,
    AnchorHTMLAttributes
} from "react";
import { CONSTS } from "./constants";

export type ImageElementProps = HTMLElementProps & {
    width?: number,
    height?: number,
    img_url: string,
    handleImageChange: (fileUrl: string) => void
}

export type ModalElementProps = HTMLElementProps & DisablelableElementProps & {
    title?: string;
    isControlVisible?: boolean,
    handleModalClose: () => void,
    handleModalValidate: () => void,
}

export type PaginationElementProps = HTMLElementProps & {
    page: number,
    pageLength: number,
}

export type SpinnereElementProps = HTMLElementProps & Partial<{
    size: boolean
}>

export type LoadableElementProps = HTMLElementProps & Partial<{
    isLoading: boolean
}>

export type DisablelableElementProps = HTMLElementProps & Partial<{
    isDisabled: boolean
}>

export type HTMLElementProps = DetailedHTMLProps<
    HTMLAttributes<ClassAttributes<HTMLDivElement>>, 
    ClassAttributes<HTMLDivElement>
>

export type PrivateViewProps = PropsWithChildren & {
    View: JSX.ElementType
}

export type TableAttribute = {
  [key: string]: TableAttributeValue
}
export type TableController<T> = Partial<{
    handleEditClick: (e: MouseEvent<HTMLButtonElement>, data: T) => void,
    handleReadClick: (e: MouseEvent<HTMLButtonElement>, data: T) => void,
    handleDeleteClick: (e: MouseEvent<HTMLButtonElement>, data: T) => void
}>

export type TableProps<T> = {
    tableAttributes: TableAttribute,
    tableData: T[],
    tableActions: TableAction[],
    controllers: TableController<T>
}

export type TableUIProps = PropsWithChildren & {
    type: TableComponentType,
}

export type TableAttributeValue = Partial<{
    thClassName: string,
    tdClassName: string,
    componentType: TableComponentType,
}>

export type TableAction = 'read' | 'edit' | 'delete' | string;
export type TableComponentType = 'status' | 'type' | 'date-format' | 'currency' | 'constant' | 'boolean';

export type PaginateLink = {
    url: string,
    label: string,
    active: boolean,
}

export type PaginateMeta = {
    current_page: number,
    last_page: number,
    first_page_url: string,
    last_page_url: string,
    links: PaginateLink[],
    next_page_url: string,
    path: string,
    per_page: number,
    prev_page_url: string,
    total: number,
}

export type Response<T> = Partial<PaginateMeta> & {
    success: boolean,
    data: T,
}

export type ResponseError = {
    message: string,
    errors: Record<string, string[]>
}

export type ErrorObject = Partial<{
    status: number,
    message: string,
    messages: Promise<string[]>
}>

export type BaseHook = {
    id: number | undefined,
    created_at?: string,
    deleted_at?: string,
    updated_at?: string,
    errors: string[],
    isDisabled: boolean,
    setId: (arg: number | undefined) => void,
    setCreated_at?: (arg: string) => void,
    setDeleted_at?: (arg: string) => void,
    setUpdated_at?: (arg: string) => void,
    setErrors: (arg: never[]) => void,
    setIsDisabled: (arg: boolean) => void,
}  

export type FormProps = DisablelableElementProps & {
    handleFormSubmit: (e: SubmitEvent) => Promise<void>,
}

export type ButtonProps = (
    DisablelableElementProps & 
    BaseButtonProps & 
    DetailedHTMLProps<
        ButtonHTMLAttributes<HTMLButtonElement>, 
        HTMLButtonElement
    >
);

export type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & BaseButtonProps;

export type BaseButtonProps = {
    buttonType: ButtonType;
    size?: ButtonSize;
}

export type FileResponse = Partial<{
    image_url: string,
    file_url: string
}>

export type UseError = {
    setError: (error: ErrorObject) => void,
    setErrorMessages: (error: string[]) => void,
    errorMessages: string[],
}

export type CurrencyDisplay = keyof Intl.NumberFormatOptionsCurrencyDisplayRegistry;
export type CurrencyStyle = keyof Intl.NumberFormatOptionsStyleRegistry;

export type ButtonType = typeof CONSTS.BUTTON.TYPES[keyof typeof CONSTS.BUTTON.TYPES];
export type ButtonSize = typeof CONSTS.BUTTON.SIZES[keyof typeof CONSTS.BUTTON.SIZES];

export type DateStyle = 'full' | 'long' | 'medium' | 'short';