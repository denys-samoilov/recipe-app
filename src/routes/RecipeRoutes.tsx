import { Navigate, Route, Routes } from 'react-router-dom';
import { RecipesPage } from '../pages/RecipesPage';
import { RecipeDetailsPage } from '../pages/RecipeDetailsPage';
import { RecipeCreatePage } from '../pages/RecipeCreatePage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { LoginPage } from '../pages/LoginPage';
import type { ReactNode } from 'react';
import { useAuthStore } from '../store/useAuthStore';

interface RequireAuthProps {
  children: ReactNode;
}

function RequireAuth( {children} : RequireAuthProps) {
  const { user, accessToken } = useAuthStore();

  if (!user || !accessToken) {
    return <Navigate to='/login' replace />;
  }

  return <>{children}</>;
}

export function RecipeRoutes(){
    return(
        <Routes>
            <Route path='/' element={<Navigate to='/recipes' replace />} />
            <Route path='/recipes' element={<RequireAuth><RecipesPage/></RequireAuth>} />
            <Route path='/recipes/add' element={<RequireAuth><RecipeCreatePage/></RequireAuth>} />
            <Route path='/recipes/:id' element={<RequireAuth><RecipeDetailsPage/></RequireAuth>}/>
            <Route path='/favorites' element={<RequireAuth><FavoritesPage/></RequireAuth>}/>
            <Route path='/login' element={<LoginPage/>}/>
        </Routes>
    )
}