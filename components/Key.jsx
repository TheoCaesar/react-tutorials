export default function Key(props) {
    return (
        <div 
            className="box" 
            onClick={() => props.handleClick(props)}
            style={{backgroundColor: (!props.isClicked) ? '' : 
                (props.isClicked && props.isCorrect) ? 
                'green' : 'rgb(255, 72, 0)'
            }}
        >
            <p>{String.fromCharCode(props.charCode)}</p>
        </div>
    )
}