import { API_BASE_URL } from '../utils/constants';
import type { Pokemon, PokemonListResponse } from '../types/pokemon';

export async function fetchAllPokemon(): Promise<PokemonListResponse> {
  const response = await fetch(`${API_BASE_URL}/pokemon?limit=1500`);
  if (!response.ok) {
    throw new Error('Failed to fetch Pokemon list');
  }
  return response.json();
}

export async function fetchPokemonByName(name: string): Promise<Pokemon> {
  const response = await fetch(`${API_BASE_URL}/pokemon/${name.toLowerCase()}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon: ${name}`);
  }
  return response.json();
}
