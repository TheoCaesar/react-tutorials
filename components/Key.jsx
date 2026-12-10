export default function Key(props) {
    return (
        <div className="box" onClick={() => props.handleClick(props)}>
            <p>{String.fromCharCode(props.charCode)}</p>
        </div>
    )
}