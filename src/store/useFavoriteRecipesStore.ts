import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface FavoriteRecipesState {
  recipesId: number[];
  addRecipeId: (recipeId: number) => void;
  removeRecipeId: (recipeId: number) => void;
}

export const useFavoriteRecipesStore = create<FavoriteRecipesState>()(
  persist(
    (set) => ({
      recipesId: [],
      
      addRecipeId: (recipeId) =>
        set((state) => ({
          recipesId: [...state.recipesId, recipeId],
        })),

      removeRecipeId: (recipeId) =>
        set((state) => ({
          recipesId: state.recipesId.filter((id) => id !== recipeId),
        })),
    }),
    {
      name: 'recipe-favorites-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ recipesId: state.recipesId }),
    }
  )
);