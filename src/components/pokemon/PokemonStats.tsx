import { Card } from '../ui/Card';
import { STAT_COLORS, STAT_LABELS } from '../../utils/constants';
import type { PokemonStat } from '../../types/pokemon';

interface PokemonStatsProps {
  stats: PokemonStat[];
}

const MAX_STAT = 255;

export function PokemonStats({ stats }: PokemonStatsProps) {
  const total = stats.reduce((sum, stat) => sum + stat.base_stat, 0);

  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold text-white">Base Stats</h2>
      <div className="space-y-3">
        {stats.map(({ stat, base_stat }) => (
          <div key={stat.name}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-gray-400">
                {STAT_LABELS[stat.name] || stat.name}
              </span>
              <span className="font-medium text-white">{base_stat}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-700">
              <div
                className={`h-full rounded-full transition-all ${
                  STAT_COLORS[stat.name] || 'bg-gray-500'
                }`}
                style={{ width: `${(base_stat / MAX_STAT) * 100}%` }}
              />
            </div>
          </div>
        ))}
        <div className="mt-4 flex justify-between border-t border-gray-700 pt-3">
          <span className="font-medium text-gray-400">Total</span>
          <span className="font-bold text-white">{total}</span>
        </div>
      </div>
    </Card>
  );
}
