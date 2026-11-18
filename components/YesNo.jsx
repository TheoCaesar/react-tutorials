import React from "react";

export default function YesNo() {        
    let bool = false;
    let onezero = 1
    const [
        isImportant, setIsImportant
    ] = React.useState('No')

    function handleClick(){
        let isEven =  ++onezero % 2 == 0
        let val = isEven ? 'Yes' : 'No'
        setIsImportant(val);
    }
    return(
        <div className="container">
            <h1>Is state important to know???</h1>
            <div className='wrapper'>
                <p className="main-content"  
                    onClick={handleClick}
                >{isImportant}</p>
            </div>
        </div>
    )
}