import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeToggleButton } from '../components/ThemeToggleButton';

interface AppLayoutProps {
  children: ReactNode;
}


export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/recipes">
            Recipe App
          </Link>

          <nav aria-label="Primary navigation" className="navbar-nav flex-row gap-3 align-items-center">
            <NavLink
              end to="/recipes"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active fw-semibold text-white' : ''}`
              }
            >
              Recipes
            </NavLink>

            <NavLink
              to="/recipes/add"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active fw-semibold text-white' : ''}`
              }
            >
              Add
            </NavLink>

            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active fw-semibold text-white' : ''}`
              }
            >
              Favorites
            </NavLink>

            <ThemeToggleButton/>

            


            
          </nav>
        </div>
      </header>

      <main className="container my-4 flex-grow-1">
        {children}
      </main>
    </div>
  );
}