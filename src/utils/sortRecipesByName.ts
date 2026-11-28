import type { Recipe } from '../types/Recipe';

export function sortRecipesByName(recipes: readonly Recipe[],sortBy?: string | null) {
  if (sortBy === 'asc') {
    return [...recipes].sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy === 'desc') {
    return [...recipes].sort((a, b) => b.name.localeCompare(a.name));
  }

  return [...recipes];
}