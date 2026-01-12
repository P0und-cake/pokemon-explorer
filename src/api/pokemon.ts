import { API_BASE_URL } from "../utils/constants";
import type { Move, Pokemon, PokemonListResponse } from "../types/pokemon";

export async function fetchAllPokemon(): Promise<PokemonListResponse> {
  const response = await fetch(`${API_BASE_URL}/pokemon?limit=1500`);
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon list");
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

export async function fetchMoveByName(name: string): Promise<Move> {
  const response = await fetch(`${API_BASE_URL}/move/${name.toLowerCase()}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch move: ${name}`);
  }
  return response.json();
}
