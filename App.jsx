
export default function App(){
    const fname = 'tim';
    const lname = 'lee';
    return (
        <div className='container'>
            <h1>Hello, {fname} {lname}👋😃</h1>
            <Greeting/>
        </div>
    )
}

function Greeting(){
    const hrs = new Date().getHours();    const mins = new Date().getMinutes();    const time = hrs % 12
    return (<h1>
                {(hrs % 12).toString().padStart(2, 0)} : {mins.toString().padStart(2, 0)} {hrs > 12 ? 'pm' : 'am\n'}
                {hrs > 12 ? 'Good evening' : 'Good morning'}
            </h1>
    )
}