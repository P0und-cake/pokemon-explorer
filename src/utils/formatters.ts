export function formatPokemonName(name: string): string {
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function formatPokemonId(id: number): string {
  return `#${id.toString().padStart(4, '0')}`;
}

export function formatHeight(decimeters: number): string {
  const meters = decimeters / 10;
  const feet = meters * 3.28084;
  const inches = Math.round((feet % 1) * 12);
  const wholeFeet = Math.floor(feet);
  return `${meters.toFixed(1)}m (${wholeFeet}'${inches}")`;
}

export function formatWeight(hectograms: number): string {
  const kg = hectograms / 10;
  const lbs = kg * 2.20462;
  return `${kg.toFixed(1)}kg (${lbs.toFixed(1)} lbs)`;
}
