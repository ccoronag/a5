export class Recipe {
    id;
    name;
    description;
    difficulty;
    cuisine;
    prepTime;
    cookTime;
    instructions;
    ingredients;

    constructor(data: any) {
        this.id = data.id;
        this.name = data.name;
        this.description = data.description;
        this.difficulty = data.difficulty;
        this.cuisine = data.cuisine;
        this.prepTime = data.prep_time;
        this.cookTime = data.cook_time;
        this.instructions = data.instructions || [];
        this.ingredients = data.ingredients || [];
    }

    get totalTime() {
        return (this.prepTime || 0) + (this.cookTime || 0);
    }

    get formattedIngredients() {
        return this.ingredients.map((item: any) => {
            const optionalLabel = item.optional ? ' (optional)' : '';
            return `${item.quantity} ${item.unit} ${item.name}${optionalLabel}`;
        });
    }

    static fromApiList(apiDataArray: any) {
        return apiDataArray.map((item: any) => new Recipe(item));
    }
}