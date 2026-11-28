import { useMutation, useQueryClient } from '@tanstack/react-query';
import { recipeRepository } from '../repositories/recipeRepository';
import type { CreateRecipeInput } from '../types/CreateRecipeInput';
import type { Recipe } from '../types/Recipe';

export function useCreateRecipeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRecipeInput) =>
      recipeRepository.create(payload),
    onSuccess: (createdRecipe: Recipe) => {
      queryClient.setQueriesData<Recipe[]>(
        { queryKey: ['recipes', 'list'] },
        (oldData) => {
          if (!oldData) return [createdRecipe];
          return [createdRecipe, ...oldData];
        }
      );
    },
  });
}