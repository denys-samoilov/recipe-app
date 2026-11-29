import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authRepository } from '../repositories/authRepository';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { useFavoriteRecipesStore } from '../store/useFavoriteRecipesStore';

interface LoginCredentials {
  username: string;
  password: string;
}

export function useLoginMutation() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ username, password }: LoginCredentials) => 
      authRepository.login(username, password),
    onSuccess: (response) => {
      const token = response.accessToken ?? null;
      useAuthStore.getState().setAuth(response, token);
      useFavoriteRecipesStore.getState().setUserId(response.id);
      queryClient.setQueryData(['auth', 'currentUser'], response);
      navigate('/');
    },
  });
}