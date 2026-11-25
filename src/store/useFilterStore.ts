import { create } from "zustand"

interface FilterState {
    tag: string | undefined;
    setTag: (tag: string) => void;
    clearTag: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
    tag: undefined,
    setTag: (tag) => set({tag: tag}),
    clearTag: () => set({tag: undefined})
}))