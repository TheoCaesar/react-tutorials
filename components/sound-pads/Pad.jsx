import { useState } from "react";

function Pad({id,color, isOn, toggleOn}){
    
    return <button 
        style={{backgroundColor: color}} 
        className={isOn ?  'on' : undefined}
        onClick={()=>toggleOn(id)}
        >            
    </button>
}

export default Pad;