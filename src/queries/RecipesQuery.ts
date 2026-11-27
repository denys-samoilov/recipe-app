import { recipeRepository } from '../repositories/recipeRepository';

export interface RecipesListParams {
  limit: number;
  skip: number;
  tag?: string;
}

export const RecipesQuery = {
  list({ limit, skip, tag }: RecipesListParams) {
    const normalizedTag = tag?.trim() || undefined;

    return {
      queryKey: normalizedTag
        ? (['recipes', 'list', 'byTag', normalizedTag, { limit, skip }] as const)
        : (['recipes', 'list', 'all', { limit, skip }] as const),
      queryFn: ({ signal }: { signal?: AbortSignal }) =>
        normalizedTag
          ? recipeRepository.getRecipesByTag(normalizedTag, limit, skip, signal)
          : recipeRepository.getAll(limit, skip, signal),
    };
  },
};