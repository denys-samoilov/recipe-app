import { useQuery } from "@tanstack/react-query";
import { RecipesQuery, type RecipesListParams } from "../queries/RecipesQuery";

export function useRecipesQuery(params: RecipesListParams) {
  return useQuery({...RecipesQuery.list(params), refetchOnMount: false});
}