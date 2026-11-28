import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useFavoriteRecipesStore } from '../store/useFavoriteRecipesStore';
import { RecipeItem } from '../components/RecipeItem';
import { recipeRepository } from '../repositories/recipeRepository';
import { Sorting } from '../components/Sorting';
import { useMemo } from 'react';
import { sortRecipesByName } from '../utils/sortRecipesByName';
import { useUrlRecipeSort } from '../hooks/useUrlRecipeSort';

export function FavoritesPage() {
  const favoriteIds = useFavoriteRecipesStore((s) => s.recipesId);
  const {sortBy} = useUrlRecipeSort();
  

  const {
    data: favoriteRecipes = [],
    isError,
    isPending,
    refetch,
  } = useQuery({
    queryKey: ['recipes', 'favorite', favoriteIds] as const,
    enabled: favoriteIds.length > 0,
    queryFn: ({ signal }) =>
      Promise.all(
        favoriteIds.map((id) => recipeRepository.getById(id, signal))
      ),
  });

  const sortedRecipes = useMemo(
      () => sortRecipesByName(favoriteRecipes, sortBy),
      [favoriteRecipes, sortBy]
    );


  if (favoriteIds.length === 0) {
    return (
      <div className="container py-4">
        <div className="alert alert-secondary text-center" role="alert">
          <p className="mb-3">You do not have any favorite recipes yet.</p>
          <Link to="/recipes" className="btn btn-primary btn-sm">
            Browse Recipes
          </Link>
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="container py-5 text-center text-secondary">
        <div className="spinner-border text-primary mb-2" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mb-0">Loading favorite recipes...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger text-center p-4" role="alert">
          <p className="mb-3">
            Failed to load favorite recipes
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-danger btn-sm px-4"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const recipes = favoriteRecipes;

  if (recipes.length === 0) {
    return (
      <div className="container py-4">
        <div className="alert alert-secondary text-center" role="alert">
          No favorite recipes found.
        </div>
      </div>
    );
  }

  return (
    <><Sorting></Sorting><div className="container py-4">
          <h1 className="h4 mb-3">Favorite Recipes</h1>
          <div className="row g-3">
              {sortedRecipes.map((recipe) => (
                  <RecipeItem key={recipe.id} recipe={recipe} />
              ))}
          </div>
      </div></>
  );
}