import { Link } from 'react-router-dom';
import { useFavoriteRecipesStore } from '../store/useFavoriteRecipesStore';
import type { Recipe } from '../types/Recipe';

interface RecipeItemProps {
  recipe: Recipe;
}

export function RecipeItem({ recipe }: RecipeItemProps) {
  const totalTime = (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);

  const isFavorite = useFavoriteRecipesStore((s) => s.recipesId.includes(recipe.id));
  const addRecipeId = useFavoriteRecipesStore((s) => s.addRecipeId);
  const removeRecipeId = useFavoriteRecipesStore((s) => s.removeRecipeId);

  const handleFavoriteToggle = () => {
    if (isFavorite) removeRecipeId(recipe.id)
    else addRecipeId(recipe.id);
  }

  return (
    <article className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h5 className="card-title m-0">
            <Link to={`/recipes/${recipe.id}`}>{recipe.name}</Link>
          </h5>
          <div className="d-flex gap-2 flex-shrink-0">
            {recipe.cuisine && (
              <span className="badge bg-light text-dark border">
                {recipe.cuisine}
              </span>
            )}
            <span className="badge text-bg-secondary">{recipe.difficulty}</span>
          </div>
        </div>

        <p className="card-text small text-secondary mb-2">
          <span>⏱ {totalTime} mins | </span>
          <span>🔥 {recipe.caloriesPerServing} kcal</span>

        </p>

        
        <div className="d-flex flex-wrap gap-1 border-top pt-2 mt-2">
          {recipe.tags.map((tag) => (
            <span key={tag} className="badge text-bg-light border small">
              #{tag}
            </span>
          ))}
        </div>
        
        <button
          type="button"
          onClick={handleFavoriteToggle}
          className={`btn btn-sm mt-3 ${isFavorite ? 'btn-primary' : 'btn-outline-primary'}`}
          aria-pressed={isFavorite}
        >
          {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>

        

        
      </div>
    </article>
  );
}