import { TYPE_COLORS } from '../../utils/constants';

const ALL_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
];

interface TypeFilterProps {
  selectedTypes: Set<string>;
  onChange: (types: Set<string>) => void;
}

export function TypeFilter({ selectedTypes, onChange }: TypeFilterProps) {
  const toggleType = (type: string) => {
    const newTypes = new Set(selectedTypes);
    if (newTypes.has(type)) {
      newTypes.delete(type);
    } else {
      newTypes.add(type);
    }
    onChange(newTypes);
  };

  const clearAll = () => {
    onChange(new Set());
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-300">Filter by Type</h3>
        {selectedTypes.size > 0 && (
          <button
            onClick={clearAll}
            className="text-xs text-gray-400 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {ALL_TYPES.map((type) => {
          const isSelected = selectedTypes.has(type);
          return (
            <label
              key={type}
              className={`flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-sm transition-colors ${
                isSelected
                  ? 'bg-gray-600 ring-1 ring-blue-500'
                  : 'bg-gray-700/50 hover:bg-gray-700'
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleType(type)}
                className="sr-only"
              />
              <span
                className={`h-3 w-3 rounded-full ${TYPE_COLORS[type] || 'bg-gray-500'}`}
              />
              <span className="capitalize text-white">{type}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
