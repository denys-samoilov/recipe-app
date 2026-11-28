import { httpClient } from "../api/httpClient";
import type { CreateRecipeInput } from "../types/CreateRecipeInput";
import type { Recipe } from "../types/Recipe";
import type { RecipeResponse } from "../types/RecipesResponse";

export const recipeRepository = {
    async getAll(limit = 10, skip = 0, signal?: AbortSignal): Promise<Recipe[]> {
        const response = await httpClient<RecipeResponse>(`/recipes?limit=${limit}&skip=${skip}`, {signal});
        return response.recipes;
    },

    async getById(id: number, signal?: AbortSignal): Promise<Recipe>{
        const response = await httpClient<Recipe>(`/recipes/${id}`, {signal});
        return response;
    },

    async create(recipe: CreateRecipeInput, signal?: AbortSignal): Promise<Recipe>{
        const response = await httpClient<Recipe>(`/recipes/add`, {
            signal,
            method: 'POST',
            body: JSON.stringify(recipe)
        })
        return {...response, 
            id: recipe.id
        };
    },

    async update(id: number, recipe: Recipe, signal?: AbortSignal): Promise<Recipe>{
        const response = await httpClient<Recipe>(`/recipes/${id}`, {
            signal,
            method: 'PUT',
            body: JSON.stringify(recipe)
        });
        return response;
    },

    async delete(id: number, signal?: AbortSignal) : Promise<void> {
        await httpClient<void>(`/recipes/${id}`, {
            signal,
            method: 'DELETE'
        })
    },

    async getTags(signal?: AbortSignal): Promise<string[]> {
        const response = await httpClient<string[]>(`/recipes/tags`, {
            signal
        })

        return response.sort();
    },

    async getRecipesByTag(tag: string, limit = 10, skip = 0, signal?: AbortSignal): Promise<Recipe[]> {
        const response = await httpClient<RecipeResponse>(`/recipes/tag/${tag}?limit=${limit}&skip=${skip}`, {
            signal
        })

        return response.recipes;
    }
}