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
      <LoginForm
        onSubmit={(data) => {loginMutation.mutateAsync(data)}}
        isPending={loginMutation.isPending}
      />
    </div>
  );
}