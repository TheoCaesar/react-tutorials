export default function GuessWordTab({value, isVisible}) {

    return (
        <div className="box">
            <p style={{display: (isVisible) ? 'block' : 'none'}}>
                {String.fromCharCode(value)}
            </p>
        </div>
    )
}