import { Fragment } from 'react';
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

interface EvolutionStageNode {
  species: { name: string; url: string };
  evolutionDetails: EvolutionDetail[];
}

interface EvolutionStage {
  stage: number;
  nodes: EvolutionStageNode[];
}

function buildEvolutionStages(chain: ChainLink): EvolutionStage[] {
  const stages: EvolutionStage[] = [];

  function traverse(link: ChainLink, depth: number) {
    if (!stages[depth]) {
      stages[depth] = { stage: depth, nodes: [] };
    }

    stages[depth].nodes.push({
      species: link.species,
      evolutionDetails: link.evolution_details,
    });

    for (const child of link.evolves_to) {
      traverse(child, depth + 1);
    }
  }

  traverse(chain, 0);
  return stages;
}

function EvolutionConnector() {
  return (
    <div className="flex flex-col items-center py-1">
      <div className="h-4 w-0.5 bg-gray-600" />
      <span className="text-lg text-gray-500">&darr;</span>
    </div>
  );
}

interface EvolutionNodeCardProps {
  species: { name: string; url: string };
  evolutionDetails: EvolutionDetail[];
  isCurrentPokemon: boolean;
  showTrigger: boolean;
}

function EvolutionNodeCard({
  species,
  evolutionDetails,
  isCurrentPokemon,
  showTrigger,
}: EvolutionNodeCardProps) {
  const pokemonId = species.url.split('/').filter(Boolean).pop();
  const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
  const triggerText = showTrigger ? getEvolutionTriggerText(evolutionDetails) : '';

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
        className="h-16 w-16 object-contain sm:h-20 sm:w-20"
        style={{ imageRendering: 'pixelated' }}
      />
      <span className="mt-1 text-sm text-white">
        {formatPokemonName(species.name)}
      </span>
      {triggerText && (
        <span className="mt-1 max-w-24 text-center text-xs text-gray-400">
          {triggerText}
        </span>
      )}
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

interface EvolutionStageRowProps {
  stage: EvolutionStage;
  currentPokemonName: string;
  showTriggers: boolean;
}

function EvolutionStageRow({
  stage,
  currentPokemonName,
  showTriggers,
}: EvolutionStageRowProps) {
  const hasBranches = stage.nodes.length > 1;

  return (
    <div className="w-full">
      {hasBranches && showTriggers && (
        <p className="mb-2 text-center text-xs text-gray-500">
          Evolves into one of:
        </p>
      )}
      <div className="flex flex-wrap justify-center gap-3">
        {stage.nodes.map((node) => (
          <EvolutionNodeCard
            key={node.species.name}
            species={node.species}
            evolutionDetails={node.evolutionDetails}
            isCurrentPokemon={node.species.name === currentPokemonName}
            showTrigger={showTriggers}
          />
        ))}
      </div>
    </div>
  );
}

export function PokemonEvolutionChain({
  speciesName,
  currentPokemonName,
}: PokemonEvolutionChainProps) {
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

  const stages = buildEvolutionStages(evolutionChain.chain);

  // Hide if no evolution (single stage with single node)
  if (stages.length <= 1 && stages[0]?.nodes.length <= 1) {
    return null;
  }

  return (
    <Card className="col-span-full">
      <h2 className="mb-4 text-lg font-semibold text-white">Evolution Chain</h2>
      <div className="flex flex-col items-center gap-2">
        {stages.map((stage, index) => (
          <Fragment key={stage.stage}>
            {index > 0 && <EvolutionConnector />}
            <EvolutionStageRow
              stage={stage}
              currentPokemonName={currentPokemonName}
              showTriggers={index > 0}
            />
          </Fragment>
        ))}
      </div>
    </Card>
  );
}
