export default function GuessWordTab({value, isVisible, isGameOver}) {
    const styling = {
        display: (isVisible || isGameOver) ? 'block' : 'none',
        color: isGameOver ? 'red' : 'white'
    }
    return (
        <div className="box">
            <p style={styling}>
                {String.fromCharCode(value)}
            </p>
        </div>
    )
}