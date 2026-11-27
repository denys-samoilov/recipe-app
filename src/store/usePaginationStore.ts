import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface PaginationState {
  page: number;
  limit: number;
  setPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

export const usePaginationStore = create<PaginationState>()(persist((set) => ({
      page: 1,
      limit: 10,
      setPage: (page) => set({ page }),
      nextPage: () => set((state) => ({ page: state.page + 1 })),
      prevPage: () => set((state) => ({ page: state.page - 1 })),
    }),
    {
      name: 'recipe-pagination-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ page: state.page }),
    }
  ) 
);

  