import { Card } from '../ui/Card';
import type { PokemonSprites } from '../../types/pokemon';

interface PokemonSpritesProps {
  sprites: PokemonSprites;
  name: string;
}

interface SpriteItem {
  label: string;
  url: string | null;
}

export function PokemonSpritesDisplay({ sprites, name }: PokemonSpritesProps) {
  const spriteList: SpriteItem[] = [
    { label: 'Front', url: sprites.front_default },
    { label: 'Back', url: sprites.back_default },
    { label: 'Front Shiny', url: sprites.front_shiny },
    { label: 'Back Shiny', url: sprites.back_shiny },
    { label: 'Front Female', url: sprites.front_female },
    { label: 'Back Female', url: sprites.back_female },
  ].filter((s) => s.url);

  const officialArtwork = sprites.other?.['official-artwork']?.front_default;
  const shinyArtwork = sprites.other?.['official-artwork']?.front_shiny;

  return (
    <Card className="col-span-full">
      <h2 className="mb-4 text-lg font-semibold text-white">Sprites</h2>

      {(officialArtwork || shinyArtwork) && (
        <div className="mb-6">
          <h3 className="mb-2 text-sm text-gray-400">Official Artwork</h3>
          <div className="flex flex-wrap gap-4">
            {officialArtwork && (
              <div className="rounded-lg bg-gray-700/50 p-2">
                <img
                  src={officialArtwork}
                  alt={`${name} official artwork`}
                  className="h-32 w-32 object-contain"
                />
                <p className="mt-1 text-center text-xs text-gray-400">Default</p>
              </div>
            )}
            {shinyArtwork && (
              <div className="rounded-lg bg-gray-700/50 p-2">
                <img
                  src={shinyArtwork}
                  alt={`${name} shiny artwork`}
                  className="h-32 w-32 object-contain"
                />
                <p className="mt-1 text-center text-xs text-gray-400">Shiny</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div>
        <h3 className="mb-2 text-sm text-gray-400">Game Sprites</h3>
        <div className="flex flex-wrap gap-4">
          {spriteList.map(({ label, url }) => (
            <div key={label} className="rounded-lg bg-gray-700/50 p-2">
              <img
                src={url!}
                alt={`${name} ${label}`}
                className="h-20 w-20 object-contain"
                style={{ imageRendering: 'pixelated' }}
              />
              <p className="mt-1 text-center text-xs text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
