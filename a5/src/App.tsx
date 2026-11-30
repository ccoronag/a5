import { useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router';

const API_KEY = import.meta.env.VITE_API_KEY;
let nextId = 0;

function App() {
  const [count, setCount] = useState(0)
  // const [cuisineString, setCusine] = useState("");
  // const [difficultyString, setDifficulty] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [ingredient, setIngredient] = useState("");

  const navigate = useNavigate();

  function goToResults() {
    const params = new URLSearchParams();
    if (document.getElementById("cuisines").value) {
      params.append("cuisine", document.getElementById("cuisines").value);
    }
    if (document.getElementById("difficulties").value) {
      params.append("difficulty", document.getElementById("difficulties").value);
    }
    if (ingredients.length > 0) {
      let ingredients_query = "";
      ingredients.forEach((item) => {
        ingredients_query += item.name + ",";
      });
      params.append("ingredients", ingredients_query.slice(0, ingredients_query.length - 1));
    }
    if (params.size <= 0) {
      alert("At least one of the search parameters must be changed!");
    }
    else navigate(`/results?${params.toString()}`);
    
  }

  function addIngredient() {
    if (!ingredient) return;
    setIngredients([
      ...ingredients,
      { id: nextId++, name: ingredient}
    ]);
    nextId++;
    
  }

  function deleteIngredient(selected_ingredient) {
    setIngredients(
      ingredients.filter(i => i.id !== selected_ingredient.id)
    );
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>
          <p>Enter all of your ingredients and we will find the recipe for you!</p>
        </div>
        <form>
          <div id="dropdowns">
            <div id="cuisine-dropdown">
              <label>Cuisine</label>
              <select id="cuisines">
                <option value="">Any</option>
                <option value="american">American</option>
                <option value="chinese">Chinese</option>
                <option value="french">French</option>
                <option value="indian">Indian</option>
                <option value="japanese">Japanese</option>
                <option value="mexican">Mexican</option>
              </select>
            </div>
            <div id="difficulty-dropdown">
              <label>Difficulty</label>
              <select id="difficulties">
                <option value="">Any</option>
                <option value="hard">Hard</option>
                <option value="medium">Medium</option>
                <option value="hard">Easy</option>
              </select>
            </div>
          </div>
          <input type='text' id="ingredient-text-box" value={ingredient} onChange={e => setIngredient(e.target.value)}></input>
          <button type='button' onClick={() => addIngredient()}>
          Add Ingredient
          </button>
          <button 
            id="submit_search"
            type='button'
            onClick={() => goToResults()}
            >
            Find a Recipe
          </button>
          <ul>
            {ingredients.map(i => (
              <li key={i.id}>
                {i.name}
                <button type="button" onClick={() => deleteIngredient(i)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </form>
        
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
    </>
  )
}

export default App
