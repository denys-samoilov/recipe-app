import { useQuery } from "@tanstack/react-query";
import { TagFilterQuery } from "../queries/TagFilterQuery";

export function useTagFilterQuery() {
  return useQuery(TagFilterQuery.all());
}