export default function Main() {
    const event = () => console.log('hello')
    return (
        <main>
            <form style={{
                display: "flex",
                gap: "10px",
                justifyContent: 'center',
            }}>
                <input
                    type="text"
                    placeholder="e.g. asparagus"
                    id="ingredient-input"
                    aria-label="Add ingredient"
                />
                {/* <button onClick={function(){console.log('hello')}}>add ingredient</button> */}
                <button onMouseOver={event}>add ingredient</button>
            </form>
        </main>
    )
}