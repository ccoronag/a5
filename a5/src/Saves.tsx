import { useState, useEffect } from 'react';
import './Results.css'
import { Recipe } from '../data/Recipe';
import { RecipeSaving } from '../services/RecipeSaving';
import RecipeCard from '../components/RecipeCard';


export default function Saves() {
    const [savedRecipes, setRecipes] = useState<Recipe[]>([]);
    // const recipeStorage: RecipeSaving = new RecipeSaving();
    useEffect(() => {
        const recipeStorage = new RecipeSaving();
        recipeStorage.initStorage().then(() => {
            setRecipes(RecipeSaving.userRecipes);
        });
        
    }, []);

    async function deleteCard(recipe: Recipe) {
        await RecipeSaving.removeRecipe(recipe);
        setRecipes(RecipeSaving.userRecipes);
    }

    // setRecipes(recipeStorage.userRecipes);

    return (
        <section>
            <h1>Your Saved Recipes</h1>
            {savedRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} results_page={false} onDelete={deleteCard}/>
            ))}
        </section>
    );
}