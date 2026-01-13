import { Link } from 'react-router-dom';
import { PokemonTypes } from '../pokemon/PokemonTypes';
import { formatPokemonName } from '../../utils/formatters';
import type { Pokemon } from '../../types/pokemon';

interface StatsTableRowProps {
  pokemon: Pokemon;
  isSelected: boolean;
  onToggleSelect: () => void;
}

export function StatsTableRow({
  pokemon,
  isSelected,
  onToggleSelect,
}: StatsTableRowProps) {
  const getStat = (name: string): number => {
    const stat = pokemon.stats.find((s) => s.stat.name === name);
    return stat?.base_stat ?? 0;
  };

  const sprite = pokemon.sprites.front_default;

  return (
    <tr
      className={`border-b border-gray-700/50 transition-colors ${
        isSelected ? 'bg-blue-900/20' : 'hover:bg-gray-700/30'
      }`}
    >
      <td className="p-3 text-center">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggleSelect}
          className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-800"
        />
      </td>
      <td className="p-2">
        {sprite && (
          <img
            src={sprite}
            alt={pokemon.name}
            className="h-12 w-12 object-contain"
            loading="lazy"
          />
        )}
      </td>
      <td className="p-3">
        <Link
          to={`/pokemon/${pokemon.name}`}
          className="text-blue-400 hover:text-blue-300 hover:underline"
        >
          {formatPokemonName(pokemon.name)}
        </Link>
      </td>
      <td className="p-3 text-center text-white">{getStat('hp')}</td>
      <td className="p-3 text-center text-white">{getStat('attack')}</td>
      <td className="p-3 text-center text-white">{getStat('defense')}</td>
      <td className="p-3 text-center text-white">{getStat('special-attack')}</td>
      <td className="p-3 text-center text-white">{getStat('special-defense')}</td>
      <td className="p-3 text-center text-white">{getStat('speed')}</td>
      <td className="p-3">
        <PokemonTypes types={pokemon.types} />
      </td>
    </tr>
  );
}
