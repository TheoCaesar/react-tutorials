import { useState } from "react"
export default function AddMinus(){
    let [count, setCount] = useState(0);

    function handleAdditon(){
        console.log('adding to ' + count)
        // setCount(function (prevCount) {return ++prevCount});
        setCount(prevCount => ++prevCount);
    }
    function handleSubtraction(){
        if (count > 0){
            console.log('less from ' + count)
            // setCount(function(prevCount) {return prevCount--}); //error
            setCount(function(prevCount) {return --prevCount});
        } else {
            console.log('Cant go below 0')
        }
    }

    return (
        <div className="container">
            <h1>How many times will Bob say "state" in this section? </h1>
            <main>
                <div onClick={handleSubtraction} 
                    className="controls">
                    <p>➖</p>
                </div>
                <div className="wrapper">
                    <p className="main-content">{count}
                    </p>
                </div>
                <div className="controls" 
                    onClick={handleAdditon}>
                    <p> ➕ </p>
                </div>
            </main>
            
        </div>
    )
}