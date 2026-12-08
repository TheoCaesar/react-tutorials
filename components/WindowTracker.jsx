import { useEffect, useState } from "react"

export default function WindowTracker() {
    const [windoWidth, setWindoWidth] = useState(window.innerWidth)
    useEffect(() => {
        function trackWindowWidth() {
            console.log('resizing');
            setWindoWidth(window.innerWidth)
        }
        window.addEventListener('resize', trackWindowWidth);
        return function () {
            console.log('cleaning up...')
            window.removeEventListener('resize', trackWindowWidth)
        }
    // }, [windoWidth])
    }, [])
    return <div>  
        <p>Window width: {windoWidth}</p>  
    </div>
}