import { Recipe } from '../data/Recipe';
import { RecipeSaving } from '../services/RecipeSaving';
import './RecipeCard.css';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <li className="recipe-card">
      <h2>{recipe.name}</h2>
      <p>{recipe.description}</p>
      <a onClick={() => RecipeSaving.saveRecipe(recipe)}>Save Recipe</a>

      <div className="recipe-meta">
        <span><strong>Cuisine:</strong> {recipe.cuisine}</span>
        <span><strong>Difficulty:</strong> {recipe.difficulty}</span>
        <span><strong>Total Time:</strong> {recipe.totalTime} mins</span>
      </div>

      <div className="recipe-details">
        <div>
          <h4>Ingredients</h4>
          <ul>
            {recipe.formattedIngredients.map((line: string, index: number) => (
              <li key={index}>{line}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Instructions</h4>
          <ol>
            {recipe.instructions.map((line: string, index: number) => (
              <li key={index}>{line}</li>
            ))}
          </ol>
        </div>
      </div>
    </li>
  );
}