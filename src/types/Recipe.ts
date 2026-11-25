export interface Recipe {
    id: number;
    name: string;
    ingredients: Array<string>;
    instructions: Array<string>;
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    difficulty: string;
    tags: Array<string>;
    image: string;
}