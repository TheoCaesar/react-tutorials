import { useState } from "react";
export default function Main() {
    const [ingredients, setIngredients] = useState([]);
    const listItems = ingredients.map(ing => <li key={ing}>{ing}</li>)

    function handleSubmit($event){
        $event.preventDefault();
        const formData = new FormData($event.currentTarget);
        const ingredient = formData.get('new-ingredient');

        if (ingredient){
            setIngredients(prevIngredients => [...prevIngredients, ingredient])
            $event.target[0].value='';
        }
    }

    function handleAction(formdata){
        const ingredient = formdata.get('new-ingredient');
        if (ingredient){
            setIngredients(prevIngredients => [...prevIngredients, ingredient])
        }
    }
    return (
        <main>
            {/* <form onSubmit={handleSubmit} style={{ */}
            <form action={handleAction} style={{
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