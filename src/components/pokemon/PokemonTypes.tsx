import { TYPE_COLORS } from '../../utils/constants';
import type { PokemonType } from '../../types/pokemon';

interface PokemonTypesProps {
  types: PokemonType[];
}

export function PokemonTypes({ types }: PokemonTypesProps) {
  return (
    <div className="flex gap-2">
      {types.map(({ type }) => (
        <span
          key={type.name}
          className={`rounded-full px-4 py-1 text-sm font-medium capitalize text-white ${
            TYPE_COLORS[type.name] || 'bg-gray-500'
          }`}
        >
          {type.name}
        </span>
      ))}
    </div>
  );
}
