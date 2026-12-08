import { useState } from "react";
import WindowTracker from "./WindowTracker";

export default function WindowWrapper(){
    const [isShowing, setIsShowing] = useState(true)

    function toggleVisiblity() {
        setIsShowing(prevVale => !prevVale);
    }

    return (
        <main className="window-wrapper container">
            <button onClick={toggleVisiblity} >
                {isShowing ? 'Hide' : 'Show'} WindowTracker
            </button>
            {isShowing ?  <WindowTracker/> : undefined}
        </main>
    )
}