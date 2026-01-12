import { useQuery } from '@tanstack/react-query';
import { fetchAllPokemon } from '../api/pokemon';

export function usePokemonList() {
  return useQuery({
    queryKey: ['pokemon-list'],
    queryFn: fetchAllPokemon,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}
