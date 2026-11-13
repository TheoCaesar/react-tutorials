export function Listings(){ //named export A
    return (
        <ul className='content'>
            <li>Exciting Opportunities</li> 
            <li>Grand community</li>
            <li>Relatively easy to study & use</li>
        </ul>
    )
}
function List(){ return <h1>Hello</h1>}
function Test(){ return <h1>Test</h1>}

export {List, Test} //named export B