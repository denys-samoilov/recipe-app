import { useMutation } from '@tanstack/react-query';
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

  return useMutation({
    mutationFn: ({ username, password }: LoginCredentials) => 
      authRepository.login(username, password),
    onSuccess: (response) => {
      const token = response.accessToken ?? null;
      useAuthStore.getState().setAuth(response, token);
      useFavoriteRecipesStore.getState().setUserId(response.id);
      navigate('/');
    },
  });
}