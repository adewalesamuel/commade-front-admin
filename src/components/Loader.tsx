
import { Components } from ".";
import type { LoadableElementProps } from "../types";

export function Loader(props: LoadableElementProps){
    return (
        <>
            {props.isLoading ? 
                <div className='mt-2 d-flex justify-content-center 
                align-items-center' style={{minHeight: '200px'}}>
                    <Components.Spinner />  
                </div>
            : props.children}
        </>
    )
}