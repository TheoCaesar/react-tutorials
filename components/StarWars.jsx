import { useEffect, useState } from "react";

export default function StarWars(){
    const [starWarsData, setStarWarsData] = useState(null);
    const [count, setCount] = useState(1);
    useEffect(()=> {
            console.log('useEffect ran')
            // setCount(prevCount => prevCount + 1)
            // fetch('https://swapi.dev/api/people/'+count)
            //     .then(response => response.json())
            //     .then(data => setStarWarsData(data))
        }, [count]
    )
    console.log("rendered")

    return <>
        {/* <div style={{margin: '100px auto', width: 'fit-content'}}> */}
        <div>
            <button  style={{padding:'8px 20px'}}
                onClick={()=> setCount(prev => prev + 1)}
            >
                Add
            </button>
            <p>Count: {count}</p>
        </div>
        
        <pre>{
                JSON.stringify(
                    starWarsData, 
                    null, 
                    2
                )
            }
        </pre>
    </>
}