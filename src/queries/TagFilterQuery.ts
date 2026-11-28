import { recipeRepository } from '../repositories/recipeRepository';

export const TagFilterQuery = () => {
    return {
      queryKey: ['tags'] as const,
      queryFn: ({ signal }: { signal?: AbortSignal }) => recipeRepository.getTags(signal),
    };
};