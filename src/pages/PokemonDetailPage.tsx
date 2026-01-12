import { useParams, Link } from "react-router-dom";
import { usePokemonDetails } from "../hooks/usePokemonDetails";
import { Spinner } from "../components/ui/Spinner";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { PokemonInfo } from "../components/pokemon/PokemonInfo";
import { PokemonTypes } from "../components/pokemon/PokemonTypes";
import { PokemonStats } from "../components/pokemon/PokemonStats";
import { PokemonAbilities } from "../components/pokemon/PokemonAbilities";
import { PokemonSpritesDisplay } from "../components/pokemon/PokemonSprites";
import { PokemonMoves } from "../components/pokemon/PokemonMoves";
import { PokemonEvolutionChain } from "../components/pokemon/PokemonEvolutionChain";
import { SearchBar } from "../components/search/SearchBar";
import { formatPokemonName, formatPokemonId } from "../utils/formatters";

export function PokemonDetailPage() {
  const { name } = useParams<{ name: string }>();
  const { data: pokemon, isLoading, error } = usePokemonDetails(name || "");

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ErrorMessage
          message={`Could not find Pokemon "${name}". Please check the name and try again.`}
        />
        <Link
          to="/"
          className="mt-4 inline-block text-blue-400 hover:text-blue-300"
        >
          &larr; Back to search
        </Link>
      </div>
    );
  }

  const mainSprite =
    pokemon.sprites.other?.["official-artwork"]?.front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/"
          className="text-gray-400 hover:text-white"
          aria-label="Back to home"
        >
          &larr;
        </Link>
        <div className="flex-1">
          <SearchBar />
        </div>
      </div>

      <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        {mainSprite && (
          <img
            src={mainSprite}
            alt={pokemon.name}
            className="h-48 w-48 object-contain"
          />
        )}
        <div className="text-center sm:text-left">
          <p className="text-lg text-gray-400">{formatPokemonId(pokemon.id)}</p>
          <h1 className="mb-2 text-4xl font-bold text-white">
            {formatPokemonName(pokemon.name)}
          </h1>
          <PokemonTypes types={pokemon.types} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <PokemonEvolutionChain
          speciesName={pokemon.species.name}
          currentPokemonName={pokemon.name}
        />
        <PokemonStats stats={pokemon.stats} />
        <div className="space-y-6">
          <PokemonInfo pokemon={pokemon} />
          <PokemonAbilities abilities={pokemon.abilities} />
        </div>
        <PokemonSpritesDisplay sprites={pokemon.sprites} name={pokemon.name} />
        <PokemonMoves moves={pokemon.moves} />
      </div>
    </div>
  );
}
