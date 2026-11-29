import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface FavoriteRecipesState {
  userId: number | null;
  recipesId: number[];
  setUserId: (userId: number | undefined) => void;
  addRecipeId: (recipeId: number) => void;
  removeRecipeId: (recipeId: number) => void;
  clearRecipesId: () => void;
}

export const useFavoriteRecipesStore = create<FavoriteRecipesState>()(
  persist(
    (set) => ({
      recipesId: [],
      userId: null,

      setUserId: (userId) => set((state) => ({userId,
        recipesId: state.userId !== null && state.userId !== userId ? [] : state.recipesId})),
      
      addRecipeId: (recipeId) =>
        set((state) => ({
          recipesId: [...state.recipesId, recipeId],
        })),

      removeRecipeId: (recipeId) =>
        set((state) => ({
          recipesId: state.recipesId.filter((id) => id !== recipeId),
        })),

      clearRecipesId: () => {
        set(() => ({recipesId: []}))
      }
    }),
    {
      name: 'recipe-favorites-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({userId: state.userId, recipesId: state.recipesId }),
    }
  )
);