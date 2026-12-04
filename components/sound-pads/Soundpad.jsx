import { useState } from 'react'
import padsData from './pads'
import Pad from './Pad';

export default function Soundpad(){
    const [pads, setPads] = useState(padsData);
    const padElement = pads.map(
        pad => (<Pad 
            key={pad.id} 
            id={pad.id} 
            color={pad.color} 
            isOn={pad.on}
            toggleOn={toggle}
        />)
    )

    function toggleAll(state){
        setPads(prevPads => prevPads.map(pad => ({
            ...pad,
            on: (state == 'on') ? true : false,
            })
        ))
    }

    function toggle(id){
        setPads(prevPads => prevPads.map(
            pad => (pad.id === id) ? {...pad, on:!pad.on} : pad
        ))
    }
    
    return <main className='container soundpad'>
        <div className=' pad-container'>
            {padElement}
        </div>
        <div className="action-btns">
            <button onClick={()=>toggleAll('off')}>
                Turn All Off
            </button>
            <button onClick={()=>toggleAll('on')}>
                Turn All On
            </button>
        </div>        
    </main>
}