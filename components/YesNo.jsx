import React from "react";

export default function YesNo() {        
    const [ isImportant, setIsImportant
    ] = React.useState(true)

    function handleClick(){
        setIsImportant(prevValue => !prevValue);
    }
    return(
        <div className="container">
            <h1>Is state important to know???</h1>
            <div className='round-wrapper'>
                <p className="main-content"  
                    onClick={handleClick}
                >{isImportant ? 'Yes' : 'No'}</p>
            </div>
        </div>
    )
}