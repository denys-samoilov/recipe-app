import { useQuery } from "@tanstack/react-query";
import { RecipeDetailsQuery } from "../queries/RecipeDetailsQuery";

export function useRecipeDetailsQuery(id: number){
    return useQuery(RecipeDetailsQuery.all(id));
}