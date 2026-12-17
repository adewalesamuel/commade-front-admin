import type { PropsWithChildren } from "react";

export function Container(props: PropsWithChildren) {
    return (
        <div className='custom-container d-block mx-auto' style={{maxWidth: '600px'}}>
            {props.children}
        </div>
    )
}