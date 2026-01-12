import { useQuery } from '@tanstack/react-query';
import { fetchPokemonSpecies, fetchEvolutionChain } from '../api/pokemon';

export function useEvolutionChain(speciesName: string) {
  const speciesQuery = useQuery({
    queryKey: ['pokemon-species', speciesName],
    queryFn: () => fetchPokemonSpecies(speciesName),
    enabled: !!speciesName,
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });

  const evolutionChainId = speciesQuery.data?.evolution_chain?.url
    ? parseInt(speciesQuery.data.evolution_chain.url.split('/').filter(Boolean).pop() || '0')
    : null;

  const evolutionQuery = useQuery({
    queryKey: ['evolution-chain', evolutionChainId],
    queryFn: () => fetchEvolutionChain(evolutionChainId!),
    enabled: !!evolutionChainId,
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });

  return {
    species: speciesQuery.data,
    evolutionChain: evolutionQuery.data,
    isLoading: speciesQuery.isLoading || (speciesQuery.isSuccess && evolutionQuery.isLoading),
    isError: speciesQuery.isError || evolutionQuery.isError,
    error: speciesQuery.error || evolutionQuery.error,
  };
}
