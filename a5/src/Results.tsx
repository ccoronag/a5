import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router'

const API_KEY = import.meta.env.VITE_API_KEY;

export default function Results() {
  const [searchParams] = useSearchParams();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const cuisine = searchParams.get('cuisine')
  const difficulty = searchParams.get('difficulty')
  const ingredients = searchParams.get('ingredients')

useEffect(() => {
    async function getRecipes() {
      setLoading(true);
      setError(null);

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
        setRecipes(data.data);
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
      <h1>Recipes</h1>
      <h2>Params:</h2>
      <p>Cuisine: {cuisine}</p>
      <p>Difficulty: {difficulty}</p>
      <p>Ingredients: {ingredients}</p>

      {loading && <p>Loading recipes...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && (
        <div>
          <h2>Results:</h2>
          <pre>{JSON.stringify(recipes, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}