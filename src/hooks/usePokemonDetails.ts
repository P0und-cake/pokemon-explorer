import { useQuery } from '@tanstack/react-query';
import { fetchPokemonByName } from '../api/pokemon';

export function usePokemonDetails(name: string) {
  return useQuery({
    queryKey: ['pokemon', name],
    queryFn: () => fetchPokemonByName(name),
    enabled: !!name,
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}
