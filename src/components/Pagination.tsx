import { useRecipesQuery } from "../hooks/useRecipesQuery";
import { useUrlRecipeFilters } from "../hooks/useUrlRecipeFilters";
import { usePaginationStore } from "../store/usePaginationStore";



export function Pagination() {

  const {page, nextPage, prevPage, limit} = usePaginationStore();
  const skip = (page-1)*limit;

  const {tag} = useUrlRecipeFilters();

  const{
    data: recipes = []
  } = useRecipesQuery({limit, skip, tag})

  return (
    <nav aria-label="Task navigation" className="mt-4 pt-3 border-top d-flex justify-content-between align-items-center px-2">
      <button
        onClick={prevPage}
        disabled={page === 1}
        className="btn btn-outline-secondary btn-sm px-3"
      >
        Previous
      </button>

      <span className="text-muted small">
        Page <span className="fw-bold text-body">{page}</span>
      </span>

      <button
        onClick={nextPage}
        className="btn btn-outline-secondary btn-sm px-3"
        disabled ={recipes.length < limit}
      >
        Next
      </button>
    </nav>
  );
}