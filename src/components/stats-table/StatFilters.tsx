import { STAT_LABELS } from '../../utils/constants';

export type StatName =
  | 'hp'
  | 'attack'
  | 'defense'
  | 'special-attack'
  | 'special-defense'
  | 'speed';

export type StatComparator = '>' | '<' | '=' | '>=' | '<=';

export interface StatFilter {
  id: string;
  stat: StatName;
  comparator: StatComparator;
  value: number;
}

interface StatFiltersProps {
  filters: StatFilter[];
  onChange: (filters: StatFilter[]) => void;
}

const statOptions: { value: StatName; label: string }[] = [
  { value: 'hp', label: STAT_LABELS['hp'] },
  { value: 'attack', label: STAT_LABELS['attack'] },
  { value: 'defense', label: STAT_LABELS['defense'] },
  { value: 'special-attack', label: STAT_LABELS['special-attack'] },
  { value: 'special-defense', label: STAT_LABELS['special-defense'] },
  { value: 'speed', label: STAT_LABELS['speed'] },
];

const comparatorOptions: { value: StatComparator; label: string }[] = [
  { value: '>', label: '>' },
  { value: '>=', label: '>=' },
  { value: '=', label: '=' },
  { value: '<', label: '<' },
  { value: '<=', label: '<=' },
];

export function StatFilters({ filters, onChange }: StatFiltersProps) {
  const addFilter = () => {
    onChange([
      ...filters,
      {
        id: crypto.randomUUID(),
        stat: 'attack',
        comparator: '>',
        value: 100,
      },
    ]);
  };

  const updateFilter = (id: string, updates: Partial<StatFilter>) => {
    onChange(
      filters.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
  };

  const removeFilter = (id: string) => {
    onChange(filters.filter((f) => f.id !== id));
  };

  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-gray-300">Stat Filters</h3>
      <div className="space-y-2">
        {filters.map((filter) => (
          <div key={filter.id} className="flex items-center gap-2">
            <select
              value={filter.stat}
              onChange={(e) =>
                updateFilter(filter.id, { stat: e.target.value as StatName })
              }
              className="rounded border border-gray-600 bg-gray-700 px-2 py-1.5 text-sm text-white"
            >
              {statOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={filter.comparator}
              onChange={(e) =>
                updateFilter(filter.id, {
                  comparator: e.target.value as StatComparator,
                })
              }
              className="rounded border border-gray-600 bg-gray-700 px-2 py-1.5 text-sm text-white"
            >
              {comparatorOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <input
              type="number"
              value={filter.value}
              onChange={(e) =>
                updateFilter(filter.id, {
                  value: parseInt(e.target.value) || 0,
                })
              }
              min={0}
              max={255}
              className="w-20 rounded border border-gray-600 bg-gray-700 px-2 py-1.5 text-sm text-white"
            />

            <button
              onClick={() => removeFilter(filter.id)}
              className="rounded p-1.5 text-gray-400 hover:bg-gray-700 hover:text-white"
              aria-label="Remove filter"
            >
              &times;
            </button>
          </div>
        ))}

        <button
          onClick={addFilter}
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          + Add Filter
        </button>
      </div>
    </div>
  );
}
