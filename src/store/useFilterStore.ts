import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface FilterState {
  tag: string | undefined;
  setTag: (tag: string | undefined) => void;
  clearTag: () => void;
}

export const useFilterStore = create<FilterState>()(persist((set) => ({
      tag: undefined,
      setTag: (tag) => set({ tag }),
      clearTag: () => set({ tag: undefined }),
    }),
    {
      name: 'recipe-filter-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ tag: state.tag }),
    }
  )
);