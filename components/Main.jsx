export default function Main() {
    const ingredients = ["tomatoes", "cauliflower", "escargot", "cabbages", "onions", "rice", "soy sauce"]
    const listItems = ingredients.map(ing => <li key={ing}>{ing}</li>)

    function handleSubmit($event){
        $event.preventDefault();
        const formData = new FormData($event.currentTarget);
        const ingredient = formData.get('new-ingredient');
        ingredients.push(ingredient);
        console.dir({formData, ingredient: ingredients.toReversed()[0]})
    }
    return (
        <main>
            <form onSubmit={handleSubmit} style={{
                display: "flex",
                gap: "10px",
                justifyContent: 'center',
            }}>
                <input
                    type="text"
                    placeholder="e.g. asparagus"
                    id="ingredient-input"
                    aria-label="Add ingredient"
                    name='new-ingredient'
                />
                <button>add ingredient</button>
            </form>
            <div className="ingredient-list">
                <ul> {listItems} </ul>
            </div>
        </main>
    )
}