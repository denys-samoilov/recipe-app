import { Link, useParams } from 'react-router-dom';
import { useRecipeDetailsQuery } from '../hooks/useRecipeDetailsQuery';
import { useFavoriteRecipesStore } from '../store/useFavoriteRecipesStore';

export function RecipeDetailsPage() {
  const {id} = useParams<{ id: string }>();
  const numericId = Number(id);

  const {
    data: recipe,
    isLoading,
    isError,
    error,
    refetch,
  } = useRecipeDetailsQuery(numericId);


  

  const isFavorite = useFavoriteRecipesStore((s) => s.recipesId.includes(numericId));
  const addRecipeId = useFavoriteRecipesStore((s) => s.addRecipeId);
  const removeRecipeId = useFavoriteRecipesStore((s) => s.removeRecipeId);

  if (isLoading) {
    return (
      <div className="container py-4">
        <div className="d-flex align-items-center gap-2 text-secondary">
          <div className="spinner-border spinner-border-sm" role="status" />
          <span>Loading recipe...</span>
        </div>
      </div>
    );
  }

  if (isError || !recipe) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger" role="alert">
          {error instanceof Error ? error.message : 'Помилка завантаження рецепта'}
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-primary btn-sm"
          >
            Retry
          </button>
          <Link to="/" className="btn btn-outline-secondary btn-sm">
            ← Back to list
          </Link>
        </div>
      </div>
    );
  }

  const totalTime = (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeRecipeId(recipe.id);
    } else {
      addRecipeId(recipe.id);
    }
  };

  return (
    <div className="container py-4">
      <div className="mb-3">
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          ← Back to list
        </Link>
      </div>
      <img
        src={recipe.image}
        alt={recipe.name}
        className="card-img-top"
        style={{ maxHeight: 360, objectFit: 'cover' }}
      />

      <article className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
            <div>
              <h2 className="card-title mb-1">{recipe.name}</h2>
              <div className="d-flex flex-wrap gap-2">
                  <span className="badge bg-light text-dark border">
                    {recipe.cuisine}
                  </span>
                <span className="badge text-bg-secondary">{recipe.difficulty}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleFavorite}
              className={`btn btn-sm ${
                isFavorite ? 'btn-primary' : 'btn-outline-primary'
              }`}
              aria-pressed={isFavorite}
            >
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
          </div>

          <p className="text-secondary small mb-3">
            <span>⏱ {totalTime} mins | </span>
            <span>🔥 {recipe.caloriesPerServing} kcal</span>
          </p>

          
          <section className="mb-4">
            <h5 className="h6 fw-bold">Ingredients</h5>
            <ul className="list-group list-group-flush">
              {recipe.ingredients.map((item, idx) => (
                <li key={`${idx}-${item}`} className="list-group-item px-0 py-1">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          
          <section className="mb-3">
            <h5 className="h6 fw-bold">Instructions</h5>
            <ol className="ps-3 mb-0">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="mb-1">
                  {step}
                </li>
              ))}
            </ol>
          </section>


          <div className="d-flex flex-wrap gap-1 border-top pt-3 mt-3">
            {recipe.tags.map((tag) => (
              <span key={tag} className="badge text-bg-light border">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}