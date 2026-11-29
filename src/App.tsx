import { useApplyTheme } from "./hooks/useApplyTheme"
import { AppLayout } from "./layouts/AppLayout"
import { RecipeRoutes } from "./routes/RecipeRoutes"

function App() {
  useApplyTheme()

  return (
    <AppLayout>
      <div className="container py-5" style={{ maxWidth: '700px' }}>
        <RecipeRoutes/>
      </div>   
    </AppLayout>
  )
}

export default App
