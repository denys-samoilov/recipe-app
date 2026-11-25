import { create } from 'zustand';

interface PaginationState {
  page: number;
  limit: number;
  setPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

export const usePaginationStore = create<PaginationState>((set) => ({
  page: 1,
  limit: 10,
  setPage: (page) => set({page: page}),
  nextPage: () => set((state) => ({ page: state.page + 1 })),
  prevPage: () => set((state) => ({ page: state.page - 1 })),
}));