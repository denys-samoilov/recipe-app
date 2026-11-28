import { useSearchParams } from 'react-router-dom';

export function useUrlRecipeFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const tag = searchParams.get('tag')?.trim();

  const setTagToUrl = (tag: string | undefined) => {
    setSearchParams((prev) => {
      const updated = new URLSearchParams(prev);
      const normalized = tag?.trim();

      if (normalized) {
        updated.set('tag', normalized);
      } else {
        updated.delete('tag');
      }

      return updated;
    });
};

  const clearTagFromUrl = () => {
    setTagToUrl(undefined);
  };

  return {
    tag,
    setTagToUrl,
    clearTagFromUrl
  };
}