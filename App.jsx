import { useEffect, useState } from "react";

export default function App(){
    const line = '\n==============================================\n                                            '
    const [starWarsData, setStarWarsData] = useState(null);
    const [count, setCount] = useState(0);
    useEffect(()=> {
            fetch('https://swapi.dev/api/people/1')
            .then(response => response.json())
            .then(data => setStarWarsData(data));
            console.log('useEffect'+ line)

        }, [count ]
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