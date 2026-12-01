import { Recipe } from '../data/Recipe'

interface RecipeCardProps {
    recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
    return (
      <li className="recipe-card">
        <h2>{recipe.name}</h2>
        <p>{recipe.description}</p>
        <p>
          <strong>Cuisine:</strong> {recipe.cuisine} |{' '}
          <strong>Difficulty:</strong> {recipe.difficulty} |{' '}
          <strong>Total Time:</strong> {recipe.totalTime} mins
        </p>

        <h4>Instructions:</h4>
        <ol>
          {recipe.instructions.map((line: string, index: number) => (
            <li key={index}>{line}</li>
          ))}
        </ol>

        <h4>Ingredients:</h4>
        <ul>
          {recipe.formattedIngredients.map((line: string, index: number) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      </li>
    );
}