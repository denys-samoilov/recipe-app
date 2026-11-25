import type { Recipe } from '../types/Recipe';

interface RecipeItemProps {
  recipe: Recipe;
}

export function RecipeItem({ recipe }: RecipeItemProps) {
  const totalTime = (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);

  return (
    <article className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h5 className="card-title m-0">{recipe.name}</h5>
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
        
      </div>
    </article>
  );
}