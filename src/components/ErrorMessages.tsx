import type { HTMLElementProps } from '../types'

export function ErrorMessages(props: HTMLElementProps) {
    return (
        <div  className='error-message' style={props.style}>
            <div className={props.className ?? ''}>
                {props.children instanceof Array ? 
                    props.children.map((item, index) => {
                        return (
                            <div key={index} className='alert alert-danger my-1'>
                                {item}
                            </div>
                        )
                    }) : <small>{props.children}</small>
                }
            </div>
        </div>
    )
    
}