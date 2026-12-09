export default function Dice(props){
    return (
        <button className={props.isHeld ? 'selected' : null}
            onClick={() => props.handleClick(props.id)}>
                {props.value}
        </button>
    )
}