import { useSearchParams } from 'react-router-dom';

export function useUrlRecipeSort() {
  const [searchParams, setSearchParams] = useSearchParams();

  const sortBy = searchParams.get('sortby')?.trim() || undefined;

  const setSortByToUrl = (sortBy: string | undefined) => {
      setSearchParams((prev) => {
        const updated = new URLSearchParams(prev);
        const normalized = sortBy?.trim();

        if (normalized) {
          updated.set('sortby', normalized);
        } else {
          updated.delete('sortby');
        }

        return updated;
      });
  };

  const clearSortByFromUrl = () => {
    setSortByToUrl(undefined);
  };

  return {
    sortBy,
    setSortByToUrl,
    clearSortByFromUrl
  };
}