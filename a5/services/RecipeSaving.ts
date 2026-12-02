import { Recipe } from '../data/Recipe'
import localforage from 'localforage'

export class RecipeSaving {
    public userRecipes: Recipe[] = [];
    private useDefaultValues: boolean = true;

    constructor() {
        
    }

    public async initStorage() {
        let storedRecipes = await localforage.getItem("stored_recipes");

        if (this.useDefaultValues === false && storedRecipes !== null && storedRecipes !== undefined) {
            console.log("storage loaded data!");
            this.userRecipes = storedRecipes;
            // console.log(this.userRecipes);
        }
        else {
            const response = await fetch('/mock-data.json');

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            const data = await response.json();
            this.userRecipes = Recipe.fromApiList(data.data);
            this.userRecipes = await localforage.setItem("stored_recipes", this.userRecipes);
            console.log("storage loaded default data!");
            console.log(this.userRecipes);
        }
    }

    public async saveRecipe(recipe: Recipe) {
        if (this.userRecipes.find((item) => { item.id === recipe.id }) === undefined) {
            alert("This recipe is already in your saved recipes!");
            return;
        }
        this.userRecipes.push(recipe);
        this.userRecipes = await localforage.setItem("stored_recipes", this.userRecipes);
    }

    public async removeRecipe(recipe: Recipe) {
        this.userRecipes = this.userRecipes.filter((item) => {
            item.id !== recipe.id;
        });
        this.userRecipes = await localforage.setItem("stored_recipes", this.userRecipes);
    }
}