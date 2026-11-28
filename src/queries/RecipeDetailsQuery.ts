import type { QueryClient } from '@tanstack/react-query';
import { recipeRepository } from '../repositories/recipeRepository';
import type { Recipe } from '../types/Recipe';

const findClientRecipe = (id: number, queryClient: QueryClient) => {
  const listEntries = queryClient.getQueriesData<Recipe[]>({
      queryKey: ['recipes', 'list'],
    });

    for (const [, recipes] of listEntries) {
    const match = recipes?.find((recipe) => recipe.id === id);
    if (match && id > 52) {
      return match;
    }
  }
  return undefined;
}

export const RecipeDetailsQuery = (id: number, queryClient: QueryClient) => {
   {
    const match = findClientRecipe(id, queryClient);
    return {
      queryKey: ['recipe', id] as const,
      queryFn: ({ signal }: { signal?: AbortSignal }) => match ? match : recipeRepository.getById(id, signal)
    };
  }
};