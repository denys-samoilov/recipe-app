import { Navigate, Route, Routes } from 'react-router-dom';
import { RecipesPage } from '../pages/RecipesPage';
import { RecipeDetailsPage } from '../pages/RecipeDetailsPage';
import { RecipeCreatePage } from '../pages/RecipeCreatePage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { LoginPage } from '../pages/LoginPage';

export function RecipeRoutes(){
    return(
        <Routes>
            <Route path='/' element={<Navigate to='/recipes' replace />} />
            <Route path='/recipes' element={<RecipesPage/>} />
            <Route path='/recipes/add' element={<RecipeCreatePage/>} />
            <Route path='/recipes/:id' element={<RecipeDetailsPage/>}/>
            <Route path='/favorites' element={<FavoritesPage/>}/>
            <Route path='/login' element={<LoginPage/>}/>
        </Routes>
    )
}