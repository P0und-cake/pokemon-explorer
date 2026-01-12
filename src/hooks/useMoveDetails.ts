import { useQueries } from '@tanstack/react-query';
import { fetchMoveByName } from '../api/pokemon';

export function useMoveDetails(moveNames: string[]) {
  return useQueries({
    queries: moveNames.map((name) => ({
      queryKey: ['move', name],
      queryFn: () => fetchMoveByName(name),
      staleTime: Infinity,
      gcTime: Infinity,
    })),
    combine: (results) => ({
      data: results.map((result) => result.data),
      isLoading: results.some((result) => result.isLoading),
      isError: results.some((result) => result.isError),
    }),
  });
}
