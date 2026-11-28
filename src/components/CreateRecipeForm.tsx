import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { recipeSchema, type RecipeFormSchema } from '../schemas/recipeSchema';

export type CreateRecipeFormProps = {
  onSubmit: (data: RecipeFormSchema) => Promise<void> | void;
};

const DEFAULT_VALUES: RecipeFormSchema = {
  name: '',
  cuisine: '',
  prepTimeMinutes: 0,
  cookTimeMinutes: 0,
  ingredientsText: '',
  instructionsText: '',
  tagsText: ''
};

export function CreateRecipeForm({ onSubmit }: CreateRecipeFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RecipeFormSchema>({
    resolver: zodResolver(recipeSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const onValidSubmit = async (data: RecipeFormSchema) => {
    setSubmitError(null);
    try {
      await onSubmit(data);
      reset(DEFAULT_VALUES);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to save recipe');
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h4 className="card-title mb-3">Add Recipe</h4>

        {submitError && (
          <div className="alert alert-danger py-2" role="alert">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit(onValidSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="recipe-name-input" className="form-label">
              Name
            </label>
            <input
              id="recipe-name-input"
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              disabled={isSubmitting}
              {...register('name')}
            />
            {errors.name && (
              <div className="invalid-feedback d-block">{errors.name.message}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="recipe-cuisine-input" className="form-label">
              Cuisine
            </label>
            <input
              id="recipe-cuisine-input"
              type="text"
              className={`form-control ${errors.cuisine ? 'is-invalid' : ''}`}
              disabled={isSubmitting}
              {...register('cuisine')}
            />
            {errors.cuisine && (
              <div className="invalid-feedback d-block">{errors.cuisine.message}</div>
            )}
          </div>

          <div className="row mb-3">
            <div className="col-md-6 mb-3 mb-md-0">
              <label htmlFor="recipe-prep-input" className="form-label">
                Prep time (min)
              </label>
              <input
                id="recipe-prep-input"
                type="number"
                min={0}
                className={`form-control ${errors.prepTimeMinutes ? 'is-invalid' : ''}`}
                disabled={isSubmitting}
                {...register('prepTimeMinutes', { valueAsNumber: true })}
              />
              {errors.prepTimeMinutes && (
                <div className="invalid-feedback d-block">{errors.prepTimeMinutes.message}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="recipe-cook-input" className="form-label">
                Cook time (min)
              </label>
              <input
                id="recipe-cook-input"
                type="number"
                min={0}
                className={`form-control ${errors.cookTimeMinutes ? 'is-invalid' : ''}`}
                disabled={isSubmitting}
                {...register('cookTimeMinutes', { valueAsNumber: true })}
              />
              {errors.cookTimeMinutes && (
                <div className="invalid-feedback d-block">{errors.cookTimeMinutes.message}</div>
              )}
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="recipe-ingredients-input" className="form-label">
              Ingredients (one per line)
            </label>
            <textarea
              id="recipe-ingredients-input"
              rows={3}
              className={`form-control ${errors.ingredientsText ? 'is-invalid' : ''}`}
              disabled={isSubmitting}
              {...register('ingredientsText')}
            />
            {errors.ingredientsText && (
              <div className="invalid-feedback d-block">{errors.ingredientsText.message}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="recipe-instructions-input" className="form-label">
              Instructions (one per line)
            </label>
            <textarea
              id="recipe-instructions-input"
              rows={3}
              className={`form-control ${errors.instructionsText ? 'is-invalid' : ''}`}
              disabled={isSubmitting}
              {...register('instructionsText')}
            />
            {errors.instructionsText && (
              <div className="invalid-feedback d-block">{errors.instructionsText.message}</div>
            )}
          </div>
          <div className="mb-3">
  <label htmlFor="recipe-tags-input" className="form-label">
    Tags (comma or new line separated)
  </label>
  <input
    id="recipe-tags-input"
    type="text"
    placeholder="e.g. Italian, Quick, Dinner"
    className={`form-control ${errors.tagsText ? 'is-invalid' : ''}`}
    disabled={isSubmitting}
    {...register('tagsText')}
  />
  {errors.tagsText && (
    <div className="invalid-feedback d-block">{errors.tagsText.message}</div>
  )}
</div>
          

          <div className="d-flex justify-content-end gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Create Recipe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}