import { useState, useMemo } from "react";
import { Card } from "../ui/Card";
import { Spinner } from "../ui/Spinner";
import { formatPokemonName } from "../../utils/formatters";
import { TYPE_COLORS } from "../../utils/constants";
import { useMoveDetails } from "../../hooks/useMoveDetails";
import type { PokemonMove, Move } from "../../types/pokemon";

interface PokemonMovesProps {
  moves: PokemonMove[];
}

interface LevelUpMove {
  name: string;
  level: number;
}

function extractLevelUpMoves(moves: PokemonMove[]): LevelUpMove[] {
  const levelUpMoves: LevelUpMove[] = [];

  for (const move of moves) {
    const levelUpDetails = move.version_group_details.filter(
      (detail) => detail.move_learn_method.name === "level-up",
    );

    if (levelUpDetails.length > 0) {
      // Get the highest level from the most recent version groups
      const sortedDetails = [...levelUpDetails].sort((a, b) => {
        // Sort by version group (newer first based on URL id)
        const aId = parseInt(a.version_group.url.split("/").slice(-2, -1)[0]);
        const bId = parseInt(b.version_group.url.split("/").slice(-2, -1)[0]);
        return bId - aId;
      });

      levelUpMoves.push({
        name: move.move.name,
        level: sortedDetails[0].level_learned_at,
      });
    }
  }

  return levelUpMoves.sort((a, b) => a.level - b.level);
}

function extractOtherMoves(moves: PokemonMove[]): string[] {
  const otherMoves: string[] = [];

  for (const move of moves) {
    const hasLevelUp = move.version_group_details.some(
      (detail) => detail.move_learn_method.name === "level-up",
    );

    if (!hasLevelUp) {
      otherMoves.push(move.move.name);
    }
  }

  return otherMoves.sort();
}

function MoveTable({
  levelUpMoves,
  moveDetails,
  isLoading,
}: {
  levelUpMoves: LevelUpMove[];
  moveDetails: (Move | undefined)[];
  isLoading: boolean;
}) {
  const moveDetailsMap = useMemo(() => {
    const map = new Map<string, Move>();
    for (const move of moveDetails) {
      if (move) {
        map.set(move.name, move);
      }
    }
    return map;
  }, [moveDetails]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Spinner />
        <span className="ml-2 text-gray-400">Loading move details...</span>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-700 text-gray-400">
            <th className="pb-2 pr-4">Lvl</th>
            <th className="pb-2 pr-4">Name</th>
            <th className="pb-2 pr-4">Type</th>
            <th className="pb-2 pr-4 text-right">Power</th>
            <th className="pb-2 pr-4 text-right">Acc</th>
            <th className="pb-2 pr-4 text-right">PP</th>
            <th className="pb-2 pr-4 text-right">Pri</th>
            <th className="pb-2">Class</th>
          </tr>
        </thead>
        <tbody>
          {levelUpMoves.map(({ name, level }) => {
            const details = moveDetailsMap.get(name);
            return (
              <tr
                key={name}
                className="border-b border-gray-700/50 hover:bg-gray-700/30"
              >
                <td className="py-2 pr-4 text-gray-400">{level}</td>
                <td className="py-2 pr-4 text-white">
                  {formatPokemonName(name)}
                </td>
                <td className="py-2 pr-4">
                  {details && (
                    <span
                      className={`inline-block rounded px-2 py-0.5 text-xs capitalize text-white ${
                        TYPE_COLORS[details.type.name] || "bg-gray-500"
                      }`}
                    >
                      {details.type.name}
                    </span>
                  )}
                </td>
                <td className="py-2 pr-4 text-right text-white">
                  {details?.power ?? "—"}
                </td>
                <td className="py-2 pr-4 text-right text-white">
                  {details?.accuracy ?? "—"}
                </td>
                <td className="py-2 pr-4 text-right text-white">
                  {details?.pp ?? "—"}
                </td>
                <td className="py-2 pr-4 text-right text-white">
                  {details?.priority ?? "—"}
                </td>
                <td className="py-2 capitalize text-white">
                  {details?.damage_class.name ?? "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function PokemonMoves({ moves }: PokemonMovesProps) {
  const [showOtherMoves, setShowOtherMoves] = useState(false);

  const levelUpMoves = useMemo(() => extractLevelUpMoves(moves), [moves]);
  const otherMoves = useMemo(() => extractOtherMoves(moves), [moves]);

  const moveNames = useMemo(
    () => levelUpMoves.map((m) => m.name),
    [levelUpMoves],
  );

  const { data: moveDetails, isLoading } = useMoveDetails(moveNames);

  return (
    <Card className="col-span-full">
      <h2 className="mb-4 text-lg font-semibold text-white">
        Level-Up Moves ({levelUpMoves.length})
      </h2>

      <MoveTable
        levelUpMoves={levelUpMoves}
        moveDetails={moveDetails}
        isLoading={isLoading}
      />

      {otherMoves.length > 0 && (
        <div className="mt-6 border-t border-gray-700 pt-4">
          <button
            onClick={() => setShowOtherMoves(!showOtherMoves)}
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            {showOtherMoves
              ? "Hide other moves"
              : `Show ${otherMoves.length} other moves (TM, Egg, Tutor)`}
          </button>

          {showOtherMoves && (
            <div className="mt-3 flex flex-wrap gap-2">
              {otherMoves.map((name) => (
                <span
                  key={name}
                  className="rounded bg-gray-700 px-2 py-1 text-sm text-gray-200"
                >
                  {formatPokemonName(name)}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
