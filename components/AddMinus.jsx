import { useState } from "react"
export default function AddMinus(){
    let [count, setCount] = useState(0);

    function handleAdditon(){
        console.log('adding to ' + count)
        setCount(count+1);
    }
    function handleSubtraction(){
        if (count > 0){
            console.log('less from ' + count)
            setCount(count-1);
        } else {
            console.log('Cant go below 0')
        }
    }

    return (
        <div className="container">
            <h1>How many times will Bob say "state" in this section? </h1>
            <main>
                <div className="controls">
                    <p onClick={handleSubtraction}>➖</p>
                </div>
                <div className="wrapper">
                    <p className="main-content">{count}
                    </p>
                </div>
                <div className="controls">
                    <p onClick={handleAdditon}> ➕ </p>
                </div>
            </main>
            
        </div>
    )
}