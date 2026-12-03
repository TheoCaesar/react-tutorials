function Pad({color, isOn}){
    return <button 
        style={{backgroundColor: color}} 
        className={isOn && 'on'}>            
    </button>
}

export default Pad;