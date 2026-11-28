import { z } from 'zod';

export const recipeSchema = z.object({
    name: z.string().trim().min(3, "Input at least 3 symbols"),
    cuisine: z.string().trim().min(1, "Input cuisine"),
    prepTimeMinutes: z.number().min(0, "Cannot be less than zero"),
    cookTimeMinutes: z.number().min(0, "Cannot be less than zero"),
    ingredientsText: z.string().trim().min(1, "Field can't be empty"),
    instructionsText: z.string().trim().min(1, "Field can't be empty"),
    tagsText: z.string().trim().min(1, "Field can't be empty")
})

export type RecipeFormSchema = z.infer<typeof recipeSchema>;