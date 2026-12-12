export default function Lingua(props) {
    const styling = {
        backgroundColor: props.bgColor, 
        color: props.textColor, 
        opacity: props.isLost ? '0.3' : '1'
    }

    return <div className="lingua">
        <p style={styling}>{props.name}</p>
        {props.isLost ? <p className="bomb">💣</p> : undefined}
    </div>
}