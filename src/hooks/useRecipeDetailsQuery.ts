import { QueryClient, useQuery, useQueryClient } from "@tanstack/react-query";
import { RecipeDetailsQuery } from "../queries/RecipeDetailsQuery";

export function useRecipeDetailsQuery(id: number){
    const queryClient = useQueryClient();
    return useQuery(RecipeDetailsQuery.all(id, queryClient));
}