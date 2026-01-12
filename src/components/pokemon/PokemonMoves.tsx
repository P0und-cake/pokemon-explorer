import { useState } from 'react';
import { Card } from '../ui/Card';
import { formatPokemonName } from '../../utils/formatters';
import type { PokemonMove } from '../../types/pokemon';

interface PokemonMovesProps {
  moves: PokemonMove[];
}

const MOVES_PER_PAGE = 20;

export function PokemonMoves({ moves }: PokemonMovesProps) {
  const [showAll, setShowAll] = useState(false);

  const sortedMoves = [...moves].sort((a, b) =>
    a.move.name.localeCompare(b.move.name)
  );

  const displayedMoves = showAll
    ? sortedMoves
    : sortedMoves.slice(0, MOVES_PER_PAGE);

  return (
    <Card className="col-span-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          Moves ({moves.length})
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {displayedMoves.map(({ move }) => (
          <span
            key={move.name}
            className="rounded bg-gray-700 px-2 py-1 text-sm text-gray-200"
          >
            {formatPokemonName(move.name)}
          </span>
        ))}
      </div>

      {moves.length > MOVES_PER_PAGE && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 text-sm text-blue-400 hover:text-blue-300"
        >
          {showAll
            ? 'Show less'
            : `Show all ${moves.length - MOVES_PER_PAGE} more moves`}
        </button>
      )}
    </Card>
  );
}
