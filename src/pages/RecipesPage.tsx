import { Pagination } from "../components/Pagination";
import { RecipeList } from "../components/RecipeList";
import { Sorting } from "../components/Sorting";
import { TagFilterSelect } from "../components/TagFilterSelect";


export function RecipesPage() {
  

  return (
    <>
      <Sorting/>
      <TagFilterSelect />
      <RecipeList />
      <Pagination />
    </>
  );
}