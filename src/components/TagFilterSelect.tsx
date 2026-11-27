import { useFilterStore } from '../store/useFilterStore';
import { usePaginationStore } from '../store/usePaginationStore';
import { useTagFilterQuery } from '../hooks/useTagFilterQuery';

export function TagFilterSelect() {
  const tag = useFilterStore((s) => s.tag);
  const setTag = useFilterStore((s) => s.setTag);
  const clearTag = useFilterStore((s) => s.clearTag);
  const setPage = usePaginationStore((s) => s.setPage);

  const {
    data: tags = [],
    isPending,
    isError,
  } = useTagFilterQuery();

  const handleChange = (value: string) => {
    setTag(value);
    setPage(1); 
  };

  const handleReset = () => {
    clearTag();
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