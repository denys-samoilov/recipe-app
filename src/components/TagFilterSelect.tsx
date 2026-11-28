import { usePaginationStore } from '../store/usePaginationStore';
import { useTagFilterQuery } from '../hooks/useTagFilterQuery';
import { useUrlRecipeFilters } from '../hooks/useUrlRecipeFilters';
import { useEffect } from 'react';

export function TagFilterSelect() {
  const setPage = usePaginationStore((s) => s.setPage);

  const {
    data: tags = [],
    isPending,
    isError,
  } = useTagFilterQuery();

  const {tag, setTagToUrl, clearTagFromUrl} = useUrlRecipeFilters();

  useEffect(() => {
  if (tag && !isPending && !isError) {
    if (!tags.includes(tag)) {
      clearTagFromUrl();
      setPage(1);
    }
  }
  }, [tag, tags, isPending, isError, clearTagFromUrl, setPage])

  const handleChange = (value: string) => {
    setTagToUrl(value)
    
    setPage(1); 
  };

  const handleReset = () => {
    clearTagFromUrl();

    setPage(1);
  };

  return (
    <div className="d-flex align-items-end gap-2 mb-3">
      <div className="flex-grow-1">
        <label htmlFor="tag-filter-select" className="form-label mb-1">
          Filter by tag
        </label>
        <select
          id="tag-filter-select"
          className="form-select"
          value={tag ?? ''}
          disabled={isPending || isError}
          onChange={(e) => handleChange(e.target.value)}
        >
          <option value="">
            {isPending
              ? 'Loading tags...'
              : isError
                ? 'Failed to load tags'
                : 'All tags'}
          </option>
          {tags.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {tag && (
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={handleReset}
        >
          Reset
        </button>
      )}
    </div>
  );
}