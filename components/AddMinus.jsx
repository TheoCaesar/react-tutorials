import { useState } from "react"
export default function AddMinus(){
    let [count, setCount] = useState(0);

    function handleAdditon(){
        setCount(prevCount => ++prevCount);
    }
    function handleSubtraction(){
        if (count > 0){
            setCount(function(prevCount) {return --prevCount});
        } else console.log('Cant go below 0')
    }

    const handleReset = () => setCount(0)
    console.log("Addminus rendered")
    return (
        <div className="container">
            <h1>How many times will Bob say "state" in this section? </h1>
            <main>
                <div onClick={handleSubtraction} 
                    className="controls">
                    <p>➖</p>
                </div>
                <CounterWrapper count={count}/>
                
                <div className="controls" 
                    onClick={handleAdditon}>
                    <p> ➕ </p>
                </div>
            </main>
            <div onClick={handleReset}>
                <p className='reset'>
                    Reset
                </p>
            </div>
        </div>
    )
}

function CounterWrapper ({count}){
    console.log("CounterWrapper rendered")
    return <div className="round-wrapper">
        <p className="main-content">{count}
        </p>
    </div>
}