import { Card } from '../ui/Card';
import type { PokemonAbility } from '../../types/pokemon';
import { formatPokemonName } from '../../utils/formatters';

interface PokemonAbilitiesProps {
  abilities: PokemonAbility[];
}

export function PokemonAbilities({ abilities }: PokemonAbilitiesProps) {
  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold text-white">Abilities</h2>
      <ul className="space-y-2">
        {abilities.map(({ ability, is_hidden }) => (
          <li
            key={ability.name}
            className="flex items-center justify-between rounded bg-gray-700/50 px-3 py-2"
          >
            <span className="text-white">
              {formatPokemonName(ability.name)}
            </span>
            {is_hidden && (
              <span className="rounded bg-purple-600 px-2 py-0.5 text-xs text-white">
                Hidden
              </span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
