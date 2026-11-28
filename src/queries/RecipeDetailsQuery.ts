import { recipeRepository } from '../repositories/recipeRepository';

export const RecipeDetailsQuery = {
  all(id: number) {
    return {
      queryKey: ['recipe', id] as const,
      queryFn: ({ signal }: { signal?: AbortSignal }) => recipeRepository.getById(id, signal),
    };
  },
};