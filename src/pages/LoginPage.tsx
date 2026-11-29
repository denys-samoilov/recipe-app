import { useQueryClient } from '@tanstack/react-query';
import { LoginForm } from '../components/LoginForm';
import { useAuthStore } from '../store/useAuthStore';
import { useLoginMutation } from '../hooks/useLoginMutation';

export function LoginPage() {
  const queryClient = useQueryClient();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const loginMutation = useLoginMutation();

  const handleLogout = () => {
    logout();
    queryClient.removeQueries({ queryKey: ['auth'] });
  };

  return (
    <div className="container py-4" style={{ maxWidth: 480 }}>
      {user ? (
        <div className="card shadow-sm">
          <div className="card-body d-flex justify-content-between align-items-center gap-2">
            <div>
              <div className="text-secondary small">Signed in as</div>
              <strong>
                {user.firstName} {user.lastName} ({user.username})
              </strong>
            </div>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </div>
        </div>
      ) : (
        <LoginForm
          onSubmit={async (data) => {
            await loginMutation.mutateAsync(data);
          }}
          isPending={loginMutation.isPending}
        />
      )}
    </div>
  );
}