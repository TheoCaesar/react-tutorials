export default function GuessWordTab({value, isVisible}) {
    console.log(isVisible, value)
    return (
        <div className="box">
            <p style={{display: (isVisible) ? 'block' : 'none'}}>
                {String.fromCharCode(value)}
            </p>
        </div>
    )
}