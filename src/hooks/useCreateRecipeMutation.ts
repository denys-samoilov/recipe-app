import { useMutation, useQueryClient } from '@tanstack/react-query';
import { recipeRepository } from '../repositories/recipeRepository';
import type { CreateRecipeInput } from '../types/CreateRecipeInput';


export function useCreateRecipeMutation() {

  return useMutation({
    mutationFn: (payload: CreateRecipeInput) => recipeRepository.create(payload)
    
  });
}