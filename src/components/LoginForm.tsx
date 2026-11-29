import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '../schemas/loginSchema';

export type LoginFormProps = {
  onSubmit: (data: LoginFormData) => Promise<void> | void;
  isPending: boolean;
};

const DEFAULT_VALUES: LoginFormData = {
  username: '',
  password: '',
};

export function LoginForm({ onSubmit, isPending }: LoginFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const handleValidSubmit = async (data: LoginFormData) => {
    setSubmitError(null);
    try {
      await onSubmit(data);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h4 className="card-title mb-3">Sign In</h4>

        {submitError && (
          <div className="alert alert-danger py-2" role="alert">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit(handleValidSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="login-username-input" className="form-label">
              Username
            </label>
            <input
              id="login-username-input"
              type="text"
              autoComplete="username"
              className={`form-control ${errors.username ? 'is-invalid' : ''}`}
              disabled={isPending}
              {...register('username')}
            />
            {errors.username && (
              <div className="invalid-feedback d-block">
                {errors.username.message}
              </div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="login-password-input" className="form-label">
              Password
            </label>
            <input
              id="login-password-input"
              type="password"
              autoComplete="current-password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              disabled={isPending}
              {...register('password')}
            />
            {errors.password && (
              <div className="invalid-feedback d-block">
                {errors.password.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isPending}
          >
            {isPending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}