import { RecipeItem } from './RecipeItem';
import { usePaginationStore } from '../store/usePaginationStore';
import { useRecipesQuery } from '../hooks/useRecipesQuery';
import { useUrlRecipeFilters } from '../hooks/useUrlRecipeFilters';
import { useMemo } from 'react';
import { useUrlRecipeSort } from '../hooks/useUrlRecipeSort';



export function RecipeList() {
  const page = usePaginationStore((s)=> s.page);
  const limit = usePaginationStore((s)=> s.limit);
  const skip = (page-1)*limit;

  const {tag} = useUrlRecipeFilters();

  const {sortBy} = useUrlRecipeSort();


  const {
    data: recipes = [],
    isPending,
    isError,
    error,
    refetch,
  } = useRecipesQuery({limit, skip, tag})

  const sortedRecipes = useMemo(() => {
    if (sortBy === 'asc') {
      return [...recipes].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'desc') {
      return [...recipes].sort((a, b) => b.name.localeCompare(a.name));
    }
    return recipes;
  }, [recipes, sortBy])






  if (isPending) {
    return (
      <div className="text-center py-5 text-secondary">
        <div className="spinner-border text-primary mb-2" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mb-0">Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="alert alert-danger text-center p-4 my-4" role="alert">
        <p className="mb-3">
          {error instanceof Error ? error.message : 'Failed to load recipes'}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="btn btn-danger btn-sm px-4"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="alert alert-secondary text-center" role="alert">
        List is empty. Please add a new recipe.
      </div>
    );
  }

  return (
    <div className="row g-3">
      {sortedRecipes.map((recipe) => (
          <RecipeItem key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}