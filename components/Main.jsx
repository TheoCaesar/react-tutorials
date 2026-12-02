import { useState } from "react";
import Recipe from "./Recipe";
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
    const [recipeShown, setRecipeShown] = useState(false)
    function toggleRecipeView(){
        setRecipeShown(prevRecipeShown => !prevRecipeShown)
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
            {ingredients.length > 0 &&  <div className="ingredient-list">
                <h1>Ingredients on hand:</h1>
                <ul> {listItems} </ul>                
                {ingredients.length > 4 &&  <div className="get-recipe-container">
                    <div>
                        <h3>Ready for a  recipe ?</h3>
                        <p>Generate a recipe from your list of ingredients</p>
                    </div>
                    <button onClick={toggleRecipeView}>Get a recipe</button>
                </div>}
            </div>}
            {recipeShown && <Recipe/>}
        </main>
    )
}