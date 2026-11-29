import { useNavigate } from "react-router-dom";
import { CreateRecipeForm } from "../components/CreateRecipeForm";
import { useCreateRecipeMutation } from "../hooks/useCreateRecipeMutation";
import type { RecipeFormSchema } from "../schemas/recipeSchema";

export function RecipeCreatePage(){
  const createRecipeMutation = useCreateRecipeMutation();

  const navigate = useNavigate();

  const handleCreateRecipe = async (formData: RecipeFormSchema) => {
    const payload = {
      id: Date.now(),
      name: formData.name,
      cuisine: formData.cuisine,
      prepTimeMinutes: formData.prepTimeMinutes,
      cookTimeMinutes: formData.cookTimeMinutes,
      ingredients: formData.ingredientsText
        .split("\n")
        .map((line) => line.trim()),
      instructions: formData.instructionsText
        .split("\n")
        .map((line) => line.trim()),
      tags: formData.tagsText
        .split(",")
        .map((line) => line.trim())
    };

    await createRecipeMutation.mutateAsync(payload);
    navigate('/')
  };

  return (
    <CreateRecipeForm 
      onSubmit={handleCreateRecipe}
      isPending={createRecipeMutation.isPending}
    />  
  );
}