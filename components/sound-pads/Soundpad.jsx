import { useState } from 'react'
import padsData from './pads'
import Pad from './Pad';

export default function Soundpad(){
    const [pads, setPads] = useState(padsData);
    const padElement = pads.map(
        pad => (<Pad 
            key={pad.id} 
            color={pad.color} 
            isOn={pad.on}
        />)
    )
    
    return <main className='container soundpad'>
        <div className=' pad-container'>
            {padElement}
        </div>
    </main>
}