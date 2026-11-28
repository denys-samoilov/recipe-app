import { Navigate, Route, Routes } from 'react-router-dom';
import { RecipesPage } from '../pages/RecipesPage';
import { RecipeDetailsPage } from '../pages/RecipeDetailsPage';

export function RecipeRoutes(){
    return(
        <Routes>
            <Route path='/' element={<Navigate to='/recipes' replace />} />
            <Route path='/recipes' element={<RecipesPage/>} />
            <Route path='/recipes/:id' element={<RecipeDetailsPage/>}/>
            <Route path='/favorites'></Route>
        </Routes>
    )
}