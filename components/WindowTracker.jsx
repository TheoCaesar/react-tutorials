import { useEffect, useState } from "react"

export default function WindowTracker() {
    const [windoWidth, setWindoWidth] = useState(window.innerWidth)
    useEffect(()=> {
        window.addEventListener('resize', ()=>setWindoWidth(window.innerWidth))
    },[windoWidth])//
    return <div>  <p>Window width: {windoWidth}</p>  </div>
}