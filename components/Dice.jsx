export default function Dice(props){
    return (
        <button onClick={()=>console.log(props)}>{props.value}</button>
    )
}