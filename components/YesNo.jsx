import React from "react";

export default function YesNo() {
     const divStyle={
        color :"white", 
        backgroundColor :"#2b2a2b", 
        border: "10px solid white",
        borderRadius: "20px",
        margin: "50px auto",
        padding: "50px",
        minWidth: '200px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
            alignItems: 'center',
        justifyContent: 'center'
    }
    const boolStyle={
        borderRadius: '50%',  width: "100px",   height: "100px",
        backgroundColor: '#fff', display: 'flex',
        alignItems: 'center', justifyContent: 'center'
    }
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
        <div style={divStyle}>
            <h1>Is state important to know???</h1>
            <div style={boolStyle}>
                <p style={{
                    color: '#2b2a2b',
                    fontSize: "50px",
                    fontWeight: "bold"
                }}
                onClick={handleClick}
                >{isImportant}</p>
            </div>
        </div>
    )
}