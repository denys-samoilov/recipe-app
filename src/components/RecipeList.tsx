import { useQuery } from '@tanstack/react-query';
import { recipeRepository } from '../repositories/recipeRepository';
import { RecipeItem } from './RecipeItem';
import { usePaginationStore } from '../store/usePaginationStore';
import { useRecipesQuery } from '../hooks/useRecipesQuery';
import { useFilterStore } from '../store/useFilterStore';



export function RecipeList() {
  const page = usePaginationStore((s)=> s.page);
  const limit = usePaginationStore((s)=> s.limit);
  const skip = (page-1)*limit;

  const tag = useFilterStore((s)=> s.tag);


  const {
    data: recipes = [],
    isPending,
    isError,
    error,
    refetch,
  } = useRecipesQuery({limit, skip, tag})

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
      {recipes.map((recipe) => (
          <RecipeItem key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}