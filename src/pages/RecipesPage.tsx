import { Pagination } from "../components/Pagination";
import { RecipeList } from "../components/RecipeList";
import { TagFilterSelect } from "../components/TagFilterSelect";

export function RecipesPage() {
    return (
        <>
          <TagFilterSelect/>
          <RecipeList />
          <Pagination/>
        </>
    )
}