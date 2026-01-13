import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../ui/Card';
import { formatPokemonName } from '../../utils/formatters';
import { STAT_LABELS } from '../../utils/constants';
import type { Pokemon } from '../../types/pokemon';

interface ComparisonTableProps {
  pokemon: Pokemon[];
  onRemove: (name: string) => void;
  onClearAll: () => void;
}

const STAT_NAMES = [
  'hp',
  'attack',
  'defense',
  'special-attack',
  'special-defense',
  'speed',
] as const;

export function ComparisonTable({
  pokemon,
  onRemove,
  onClearAll,
}: ComparisonTableProps) {
  const statHighlights = useMemo(() => {
    const highlights: Record<string, { best: string[]; worst: string[] }> = {};

    for (const stat of STAT_NAMES) {
      const values = pokemon.map((p) => ({
        name: p.name,
        value: p.stats.find((s) => s.stat.name === stat)?.base_stat ?? 0,
      }));

      if (values.length === 0) {
        highlights[stat] = { best: [], worst: [] };
        continue;
      }

      const max = Math.max(...values.map((v) => v.value));
      const min = Math.min(...values.map((v) => v.value));

      highlights[stat] = {
        best: values.filter((v) => v.value === max).map((v) => v.name),
        worst:
          max !== min
            ? values.filter((v) => v.value === min).map((v) => v.name)
            : [],
      };
    }

    return highlights;
  }, [pokemon]);

  const totals = useMemo(() => {
    return pokemon.map((p) => ({
      name: p.name,
      total: p.stats.reduce((sum, s) => sum + s.base_stat, 0),
    }));
  }, [pokemon]);

  const bestTotal = Math.max(...totals.map((t) => t.total));
  const worstTotal = Math.min(...totals.map((t) => t.total));

  if (pokemon.length === 0) {
    return null;
  }

  return (
    <Card className="mb-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          Compare Selected ({pokemon.length})
        </h2>
        <button
          onClick={onClearAll}
          className="text-sm text-gray-400 hover:text-white"
        >
          Clear All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="p-3 text-left text-gray-400">Stat</th>
              {pokemon.map((p) => (
                <th key={p.name} className="p-3 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <img
                      src={p.sprites.front_default ?? ''}
                      alt={p.name}
                      className="h-12 w-12 object-contain"
                    />
                    <Link
                      to={`/pokemon/${p.name}`}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      {formatPokemonName(p.name)}
                    </Link>
                    <button
                      onClick={() => onRemove(p.name)}
                      className="text-gray-400 hover:text-red-400"
                      aria-label={`Remove ${p.name}`}
                    >
                      &times;
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STAT_NAMES.map((stat) => (
              <tr key={stat} className="border-b border-gray-700/50">
                <td className="p-3 text-gray-400">{STAT_LABELS[stat]}</td>
                {pokemon.map((p) => {
                  const value =
                    p.stats.find((s) => s.stat.name === stat)?.base_stat ?? 0;
                  const isBest = statHighlights[stat].best.includes(p.name);
                  const isWorst = statHighlights[stat].worst.includes(p.name);

                  return (
                    <td
                      key={p.name}
                      className={`p-3 text-center font-medium ${
                        isBest
                          ? 'text-green-400'
                          : isWorst
                            ? 'text-red-400'
                            : 'text-white'
                      }`}
                    >
                      {value}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="border-t border-gray-600">
              <td className="p-3 font-semibold text-gray-300">Total</td>
              {totals.map(({ name, total }) => {
                const isBest = total === bestTotal;
                const isWorst = total === worstTotal && bestTotal !== worstTotal;

                return (
                  <td
                    key={name}
                    className={`p-3 text-center font-bold ${
                      isBest
                        ? 'text-green-400'
                        : isWorst
                          ? 'text-red-400'
                          : 'text-white'
                    }`}
                  >
                    {total}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
}
