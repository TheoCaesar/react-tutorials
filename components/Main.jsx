import { useRef, useState, useEffect } from "react";
import Recipe from "./Recipe";
import Ingredients from "./Ingredients";
import { getRecipeFromMistral } from "../ai";
export default function Main() {
    const [ingredients, setIngredients] = useState([
        'pasta', 'ground beef', 'tomato paste', 'olive oil', 'pepper'
    ]);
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
    const [recipe, setRecipe] = useState("")
    const recipeSection = useRef(null);
    console.log(recipeSection)
    // async function getRecipe(){
    function getRecipe(){
        // const recipeMd = await getRecipeFromMistral(ingredients);
        // setRecipe(recipeMd)
        setRecipe('recipeMd')
    }

    useEffect(()=>{
        if (recipe !== '' && recipeSection.current !== null)
            // recipeSection.current.scrollIntoView()
            // const recipePosition = recipeSection.current.getBoundingClientRect().top;
            window.scroll({
                top: recipeSection.current.getBoundingClientRect().top + 50, 
                behavior:"smooth"
            })
    }, [recipeSection.current])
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
                reference={recipeSection}
                ingredients={ingredients} 
                handleFetch={getRecipe}
            />}                
            {recipe && <Recipe recipe={recipe}/>}
        </main>
    )
}