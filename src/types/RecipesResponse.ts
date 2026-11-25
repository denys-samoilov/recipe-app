import type { Recipe } from "./Recipe"

export type RecipeResponse = {
    recipes: Recipe[];
    total: number;
    skip: number;
    limit: number;
}