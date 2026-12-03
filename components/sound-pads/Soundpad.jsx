import { useState } from 'react'
import padsData from './pads'

export default function Soundpad(){
    const [pads, setPads] = useState(padsData);
    const padElement = pads.map(pad => (<button 
        key={pad.id}
        style={{backgroundColor: pad.color}}
        ></button>))
    
    return <main className='container soundpad'>
        <div className=' pad-container'>
            {padElement}
        </div>
    </main>
}