import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router'
import { Recipe } from '../data/Recipe';
import { RecipeSaving } from '../services/RecipeSaving';
import RecipeCard from '../components/RecipeCard';

const API_KEY = import.meta.env.VITE_API_KEY;

export default function Results() {
  const [searchParams] = useSearchParams();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const cuisine = searchParams.get('cuisine')
  const difficulty = searchParams.get('difficulty')
  const ingredients = searchParams.get('ingredients')

useEffect(() => {
    async function getRecipes() {
      setLoading(true);
      setError(null);
      const recipeStorage = new RecipeSaving();
      recipeStorage.initStorage().then(() => {
          setSavedRecipes(RecipeSaving.userRecipes);
      });

      try {
        const params = new URLSearchParams();
        if (cuisine) params.append('cuisine', cuisine);
        if (difficulty) params.append('difficulty', difficulty);
        if (ingredients) params.append('ingredients', ingredients);

        const url = `https://recipeapi.io/api/v1/recipes?${params.toString()}`;

        // const response = await fetch(url, {
        //   method: 'GET',
        //   headers: {
        //     'Authorization': `Bearer ${API_KEY}`,
        //     'Content-Type': 'application/json',
        //   },
        // });

        const response = await fetch('/mock-data.json') // replace with commented code above for demo/submission

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setRecipes(Recipe.fromApiList(data.data));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getRecipes();
  }, [cuisine, difficulty, ingredients]);
  
  return (
    <div>
      <p>Params: {cuisine}|{difficulty}|{ingredients}</p>
      <h1>Recipes</h1>
      {loading && <p>Loading recipes...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} results_page={true} onDelete={null}/>
      ))}
    </div>
  );
}