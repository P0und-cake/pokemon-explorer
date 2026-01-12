import { Link } from 'react-router-dom';
import { Card } from '../ui/Card';
import { Spinner } from '../ui/Spinner';
import { useEvolutionChain } from '../../hooks/useEvolutionChain';
import { formatPokemonName } from '../../utils/formatters';
import { getEvolutionTriggerText } from '../../utils/evolutionHelpers';
import type { ChainLink, EvolutionDetail } from '../../types/pokemon';

interface PokemonEvolutionChainProps {
  speciesName: string;
  currentPokemonName: string;
}

interface FlattenedStage {
  species: { name: string; url: string };
  evolutionDetails: EvolutionDetail[];
}

function flattenEvolutionChain(chain: ChainLink): FlattenedStage[] {
  const stages: FlattenedStage[] = [];

  function traverse(link: ChainLink, details: EvolutionDetail[]) {
    stages.push({
      species: link.species,
      evolutionDetails: details,
    });

    for (const evolution of link.evolves_to) {
      traverse(evolution, evolution.evolution_details);
    }
  }

  traverse(chain, []);
  return stages;
}

interface EvolutionStageProps {
  species: { name: string; url: string };
  isCurrentPokemon: boolean;
}

function EvolutionStage({ species, isCurrentPokemon }: EvolutionStageProps) {
  const pokemonId = species.url.split('/').filter(Boolean).pop();
  const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

  const content = (
    <div
      className={`flex flex-col items-center rounded-lg p-3 transition-colors ${
        isCurrentPokemon
          ? 'bg-blue-600/30 ring-2 ring-blue-500'
          : 'bg-gray-700/50 hover:bg-gray-600/50'
      }`}
    >
      <img
        src={spriteUrl}
        alt={species.name}
        className="h-20 w-20 object-contain"
        style={{ imageRendering: 'pixelated' }}
      />
      <span className="mt-1 text-sm text-white">
        {formatPokemonName(species.name)}
      </span>
    </div>
  );

  if (isCurrentPokemon) {
    return content;
  }

  return (
    <Link to={`/pokemon/${species.name}`} className="block">
      {content}
    </Link>
  );
}

interface EvolutionArrowProps {
  details: EvolutionDetail[];
}

function EvolutionArrow({ details }: EvolutionArrowProps) {
  const triggerText = getEvolutionTriggerText(details);

  return (
    <div className="mx-2 flex flex-col items-center">
      <span className="text-2xl text-gray-400">&rarr;</span>
      {triggerText && (
        <span className="max-w-24 text-center text-xs text-gray-500">
          {triggerText}
        </span>
      )}
    </div>
  );
}

export function PokemonEvolutionChain({ speciesName, currentPokemonName }: PokemonEvolutionChainProps) {
  const { evolutionChain, isLoading, isError } = useEvolutionChain(speciesName);

  if (isLoading) {
    return (
      <Card>
        <h2 className="mb-4 text-lg font-semibold text-white">Evolution Chain</h2>
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      </Card>
    );
  }

  if (isError || !evolutionChain) {
    return null;
  }

  const stages = flattenEvolutionChain(evolutionChain.chain);

  if (stages.length <= 1) {
    return null;
  }

  return (
    <Card className="col-span-full">
      <h2 className="mb-4 text-lg font-semibold text-white">Evolution Chain</h2>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {stages.map((stage, index) => (
          <div key={stage.species.name} className="flex items-center">
            {index > 0 && (
              <EvolutionArrow details={stage.evolutionDetails} />
            )}
            <EvolutionStage
              species={stage.species}
              isCurrentPokemon={stage.species.name === currentPokemonName}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
