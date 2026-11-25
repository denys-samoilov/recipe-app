import { Pagination } from "../components/Pagination";
import { RecipeList } from "../components/RecipeList";

export function RecipesPage() {
    return (
        <>
          <RecipeList />
          <Pagination/>
        </>
    )
}