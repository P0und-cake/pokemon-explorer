import { Card } from '../ui/Card';
import { formatHeight, formatWeight } from '../../utils/formatters';
import type { Pokemon } from '../../types/pokemon';

interface PokemonInfoProps {
  pokemon: Pokemon;
}

export function PokemonInfo({ pokemon }: PokemonInfoProps) {
  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold text-white">Info</h2>
      <dl className="grid grid-cols-2 gap-4">
        <div>
          <dt className="text-sm text-gray-400">Height</dt>
          <dd className="text-white">{formatHeight(pokemon.height)}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-400">Weight</dt>
          <dd className="text-white">{formatWeight(pokemon.weight)}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-400">Base Experience</dt>
          <dd className="text-white">{pokemon.base_experience}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-400">Order</dt>
          <dd className="text-white">#{pokemon.order}</dd>
        </div>
      </dl>
    </Card>
  );
}
