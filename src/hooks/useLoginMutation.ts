import { useMutation } from '@tanstack/react-query';
import { authRepository } from '../repositories/authRepository';

interface LoginCredentials {
  username: string;
  password: string;
}

export function useLoginMutation() {
  return useMutation({
    mutationFn: ({ username, password }: LoginCredentials) => 
      authRepository.login(username, password),
  });
}