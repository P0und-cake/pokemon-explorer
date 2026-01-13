import { useQueries } from '@tanstack/react-query';
import { fetchPokemonByName } from '../api/pokemon';
import type { Pokemon, PokemonListItem } from '../types/pokemon';

export function usePokemonBatch(pokemonNames: PokemonListItem[], limit: number) {
  const namesToFetch = pokemonNames.slice(0, limit);

  return useQueries({
    queries: namesToFetch.map((pokemon) => ({
      queryKey: ['pokemon', pokemon.name],
      queryFn: () => fetchPokemonByName(pokemon.name),
      staleTime: 1000 * 60 * 60,
      gcTime: 1000 * 60 * 60 * 24,
    })),
    combine: (results) => ({
      data: results
        .filter((r) => r.data !== undefined)
        .map((r) => r.data as Pokemon),
      isLoading: results.some((r) => r.isLoading),
      loadedCount: results.filter((r) => r.isSuccess).length,
    }),
  });
}
