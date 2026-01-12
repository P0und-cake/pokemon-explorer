import type { EvolutionDetail } from '../types/pokemon';
import { formatPokemonName } from './formatters';

export function getEvolutionTriggerText(details: EvolutionDetail[]): string {
  if (!details.length) return '';

  const detail = details[0];

  switch (detail.trigger?.name) {
    case 'level-up':
      if (detail.min_level) {
        return `Lv. ${detail.min_level}`;
      }
      if (detail.min_happiness) {
        return 'Happiness';
      }
      if (detail.known_move) {
        return `Know ${formatPokemonName(detail.known_move.name)}`;
      }
      if (detail.known_move_type) {
        return `Know ${formatPokemonName(detail.known_move_type.name)} move`;
      }
      if (detail.location) {
        return 'Special Location';
      }
      if (detail.time_of_day) {
        return `${detail.time_of_day.charAt(0).toUpperCase() + detail.time_of_day.slice(1)}`;
      }
      if (detail.min_affection) {
        return 'Affection';
      }
      if (detail.min_beauty) {
        return 'Beauty';
      }
      return 'Level Up';

    case 'use-item':
      if (detail.item) {
        return formatPokemonName(detail.item.name);
      }
      return 'Use Item';

    case 'trade':
      if (detail.held_item) {
        return `Trade w/ ${formatPokemonName(detail.held_item.name)}`;
      }
      if (detail.trade_species) {
        return `Trade for ${formatPokemonName(detail.trade_species.name)}`;
      }
      return 'Trade';

    case 'shed':
      return 'Empty slot + Pokeball';

    default:
      return '';
  }
}
