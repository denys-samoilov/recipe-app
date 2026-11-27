import { RecipeRoutes } from "./routes/RecipeRoutes"

function App() {

  return (
    <div className="container py-5" style={{ maxWidth: '700px' }}>
      <h1>Recipe App</h1>
      <RecipeRoutes/>
    </div>   
  )
}

export default App
