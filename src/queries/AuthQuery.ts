import { queryOptions } from '@tanstack/react-query';
import { authRepository } from '../repositories/authRepository';

export const currentUserQueryOptions = () =>
  queryOptions({
    queryKey: ['auth', 'currentUser'] as const,
    queryFn: ({ signal }) => authRepository.getCurrentUser(signal)
  });