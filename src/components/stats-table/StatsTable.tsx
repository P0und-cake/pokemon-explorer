import { StatsTableRow } from './StatsTableRow';
import type { Pokemon } from '../../types/pokemon';

export type SortColumn =
  | 'name'
  | 'hp'
  | 'attack'
  | 'defense'
  | 'special-attack'
  | 'special-defense'
  | 'speed';

export type SortDirection = 'asc' | 'desc';

export interface SortState {
  column: SortColumn;
  direction: SortDirection;
}

interface StatsTableProps {
  pokemon: Pokemon[];
  sortState: SortState;
  onSort: (column: SortColumn) => void;
  selectedForComparison: Set<string>;
  onToggleSelect: (name: string) => void;
}

const columns: { key: SortColumn; label: string }[] = [
  { key: 'name', label: 'Pokemon' },
  { key: 'hp', label: 'HP' },
  { key: 'attack', label: 'Atk' },
  { key: 'defense', label: 'Def' },
  { key: 'special-attack', label: 'SpA' },
  { key: 'special-defense', label: 'SpD' },
  { key: 'speed', label: 'Spd' },
];

export function StatsTable({
  pokemon,
  sortState,
  onSort,
  selectedForComparison,
  onToggleSelect,
}: StatsTableProps) {
  const SortIndicator = ({ column }: { column: SortColumn }) => {
    if (sortState.column !== column) return null;
    return (
      <span className="ml-1">{sortState.direction === 'asc' ? '▲' : '▼'}</span>
    );
  };

  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-gray-700 text-gray-400">
          <th className="p-3 text-center">
            <span className="sr-only">Select</span>
          </th>
          <th className="p-3">Sprite</th>
          {columns.map((col) => (
            <th
              key={col.key}
              className={`p-3 ${col.key === 'name' ? 'text-left' : 'text-center'}`}
            >
              <button
                onClick={() => onSort(col.key)}
                className="hover:text-white"
              >
                {col.label}
                <SortIndicator column={col.key} />
              </button>
            </th>
          ))}
          <th className="p-3">Types</th>
        </tr>
      </thead>
      <tbody>
        {pokemon.map((p) => (
          <StatsTableRow
            key={p.name}
            pokemon={p}
            isSelected={selectedForComparison.has(p.name)}
            onToggleSelect={() => onToggleSelect(p.name)}
          />
        ))}
      </tbody>
    </table>
  );
}
