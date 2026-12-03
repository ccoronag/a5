export class Recipe {
    id;
    name;
    description;
    difficulty;
    cuisine;
    prep_time;
    cook_time;
    instructions;
    ingredients;

    constructor(data: any) {
        this.id = data.id;
        this.name = data.name;
        this.description = data.description;
        this.difficulty = data.difficulty;
        this.cuisine = data.cuisine;
        this.prep_time = data.prep_time;
        this.cook_time = data.cook_time;
        this.instructions = data.instructions || [];
        this.ingredients = data.ingredients || [];
    }

    get totalTime() {
        return (Number(this.prep_time) || 0) + (Number(this.cook_time) || 0);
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