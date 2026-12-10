export default function Key(props) {
    return (
        <div className="box">
            <p>{String.fromCharCode(props.charCode)}</p>
        </div>
    )
}