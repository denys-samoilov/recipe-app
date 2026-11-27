import { recipeRepository } from '../repositories/recipeRepository';

export const TagFilterQuery = {
  all() {
    return {
      queryKey: ['recipes', 'tags'] as const,
      queryFn: ({ signal }: { signal?: AbortSignal }) => recipeRepository.getTags(signal),
    };
  },
};