export default function Ingredients({ingredients, handleFetch, reference}){
    const listItems = ingredients.map(ing => <li key={ing}>{ing}</li>)
    
    return <>
        <div className="ingredient-list">
            <h1>Ingredients on hand:</h1>
            <ul> {listItems} </ul> 
            {ingredients.length > 4 &&  <div className="get-recipe-container">
                <div ref={reference}>
                    <h3>Ready for a  recipe ?</h3>
                    <p>Generate a recipe from your list of ingredients</p>
                </div>
                <button onClick={handleFetch}>Get a recipe</button>
            </div>}
        </div>
    </>
}