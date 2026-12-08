import { useEffect, useState } from "react";

export default function App(){
    const [starWarsData, setStarWarsData] = useState(null);
    const [count, setCount] = useState(0);
    useEffect(()=> {
            console.log('useEffect ran')
        }, []
    )
    console.log("rendered")

    return <>
        <div style={{margin: '100px auto', width: 'fit-content'}}>
            <button  style={{padding:'8px 20px'}}
                onClick={()=> setCount(prev => prev + 1)}
            >
                Add
            </button>
            <p>Count: {count}</p>
        </div>
        
        {/* <pre>{
                JSON.stringify(
                    starWarsData, 
                    null, 
                    2
                )
            }
        </pre> */}
    </>
}