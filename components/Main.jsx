import { useState } from "react";
import Recipe from "./Recipe";
import Ingredients from "./Ingredients";
export default function Main() {
    const [ingredients, setIngredients] = useState([]);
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
            {ingredients.length > 0 && <Ingredients 
                ingredients={ingredients} 
                handleFetch={toggleRecipeView}
            />}                
            {recipeShown && <Recipe/>}
        </main>
    )
}