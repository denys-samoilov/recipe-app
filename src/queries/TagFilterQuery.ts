import { recipeRepository } from '../repositories/recipeRepository';

export const TagFilterQuery = {
  all() {
    return {
      queryKey: ['tags'] as const,
      queryFn: ({ signal }: { signal?: AbortSignal }) => recipeRepository.getTags(signal),
    };
  },
};