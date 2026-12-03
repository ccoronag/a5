import { Recipe } from '../data/Recipe'
import localforage from 'localforage'

export class RecipeSaving {
    public static userRecipes: Recipe[] = [];
    private useDefaultValues: boolean = false;

    constructor() {
        
    }

    public async initStorage() {
        let storedRecipes = await localforage.getItem("stored_recipes");
        if (this.useDefaultValues === true) {
            const response = await fetch('/mock-data.json');

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            const data = await response.json();
            RecipeSaving.userRecipes = Recipe.fromApiList(data.data);
            RecipeSaving.userRecipes = await localforage.setItem("stored_recipes", RecipeSaving.userRecipes);
            console.log("storage loaded default data!");
            console.log(RecipeSaving.userRecipes);
        }
        else if (storedRecipes !== null){
            console.log("storage loaded data!");
            
            RecipeSaving.userRecipes = Recipe.fromApiList(storedRecipes);
            // console.log(this.userRecipes);
        }
        else {
            RecipeSaving.userRecipes = await localforage.setItem("stored_recipes", RecipeSaving.userRecipes);
        }
        
    }

    public static async saveRecipe(recipe: Recipe) {
        if (RecipeSaving.userRecipes.find((item) => { return item.id === recipe.id; }) !== undefined) {
            alert("This recipe is already in your saved recipes!");
            return;
        }
        RecipeSaving.userRecipes.push(recipe);
        RecipeSaving.userRecipes = await localforage.setItem("stored_recipes", RecipeSaving.userRecipes);
        alert("Recipe Saved!");
    }

    public static async removeRecipe(recipe: Recipe) {
        RecipeSaving.userRecipes = RecipeSaving.userRecipes.filter((item) => {
            return item.id !== recipe.id;
        });
        RecipeSaving.userRecipes = await localforage.setItem("stored_recipes", RecipeSaving.userRecipes);
    }
}