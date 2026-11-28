import { useUrlRecipeSort } from '../hooks/useUrlRecipeSort';

export function Sorting() {
  const { sortBy, setSortByToUrl, clearSortByFromUrl } = useUrlRecipeSort();

  return (
    <div
      className="d-flex flex-wrap align-items-center gap-2"
      role="group"
      aria-label="Sort recipes"
    >
      <button
        type="button"
        onClick={() => setSortByToUrl('asc')}
        className={`btn btn-sm ${
          sortBy === 'asc' ? 'btn-primary' : 'btn-outline-primary'
        }`}
      >
        A → Z
      </button>

      <button
        type="button"
        onClick={() => setSortByToUrl('desc')}
        className={`btn btn-sm ${
          sortBy === 'desc' ? 'btn-primary' : 'btn-outline-primary'
        }`}
      >
        Z → A
      </button>

      <button
        type="button"
        onClick={clearSortByFromUrl}
        className="btn btn-sm btn-outline-secondary"
      >
        Reset
      </button>
      
    </div>
  );
}