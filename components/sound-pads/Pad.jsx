import { useState } from "react";

function Pad({color, isOn}){
    const [btnOn, setBtnOn] = useState(isOn)
    function handleOnOffSwitch(){
        setBtnOn(prevBtnOn => !prevBtnOn)
    }
    return <button 
        style={{backgroundColor: color}} 
        className={btnOn ?  'on' : undefined}
        onClick={handleOnOffSwitch}>            
    </button>
}

export default Pad;