import { useState, useMemo, useCallback } from 'react';
import { usePokemonList } from '../hooks/usePokemonList';
import { usePokemonBatch } from '../hooks/usePokemonBatch';
import { Card } from '../components/ui/Card';
import { Spinner } from '../components/ui/Spinner';
import { StatsTable, type SortState, type SortColumn } from '../components/stats-table/StatsTable';
import { StatFilters, type StatFilter } from '../components/stats-table/StatFilters';
import { TypeFilter } from '../components/stats-table/TypeFilter';
import { ComparisonTable } from '../components/stats-table/ComparisonTable';
import type { Pokemon } from '../types/pokemon';

const PAGE_SIZE = 50;

function matchesStatFilter(pokemon: Pokemon, filter: StatFilter): boolean {
  const stat = pokemon.stats.find((s) => s.stat.name === filter.stat);
  const value = stat?.base_stat ?? 0;

  switch (filter.comparator) {
    case '>':
      return value > filter.value;
    case '>=':
      return value >= filter.value;
    case '=':
      return value === filter.value;
    case '<':
      return value < filter.value;
    case '<=':
      return value <= filter.value;
    default:
      return true;
  }
}

export function PokemonStatsPage() {
  // Pagination
  const [loadedCount, setLoadedCount] = useState(PAGE_SIZE);

  // Filters
  const [statFilters, setStatFilters] = useState<StatFilter[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set());

  // Sorting
  const [sortState, setSortState] = useState<SortState>({
    column: 'name',
    direction: 'asc',
  });

  // Comparison selection
  const [selectedForComparison, setSelectedForComparison] = useState<Set<string>>(
    new Set()
  );

  // Data fetching
  const { data: pokemonList, isLoading: isListLoading } = usePokemonList();
  const {
    data: pokemonData,
    isLoading: isBatchLoading,
    loadedCount: actualLoaded,
  } = usePokemonBatch(pokemonList?.results ?? [], loadedCount);

  // Filter logic
  const filteredPokemon = useMemo(() => {
    if (!pokemonData) return [];

    return pokemonData.filter((pokemon) => {
      // Type filter (OR logic)
      if (selectedTypes.size > 0) {
        const pokemonTypeNames = pokemon.types.map((t) => t.type.name);
        const hasMatchingType = pokemonTypeNames.some((t) =>
          selectedTypes.has(t)
        );
        if (!hasMatchingType) return false;
      }

      // Stat filters (AND logic)
      for (const filter of statFilters) {
        if (!matchesStatFilter(pokemon, filter)) return false;
      }

      return true;
    });
  }, [pokemonData, statFilters, selectedTypes]);

  // Sort logic
  const sortedPokemon = useMemo(() => {
    const sorted = [...filteredPokemon];

    sorted.sort((a, b) => {
      let aVal: number | string;
      let bVal: number | string;

      if (sortState.column === 'name') {
        aVal = a.name;
        bVal = b.name;
      } else {
        const aStats = a.stats.find((s) => s.stat.name === sortState.column);
        const bStats = b.stats.find((s) => s.stat.name === sortState.column);
        aVal = aStats?.base_stat ?? 0;
        bVal = bStats?.base_stat ?? 0;
      }

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortState.direction === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      return sortState.direction === 'asc'
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });

    return sorted;
  }, [filteredPokemon, sortState]);

  // Get Pokemon objects for comparison
  const comparisonPokemon = useMemo(() => {
    if (!pokemonData) return [];
    return pokemonData.filter((p) => selectedForComparison.has(p.name));
  }, [pokemonData, selectedForComparison]);

  // Handlers
  const handleSort = useCallback((column: SortColumn) => {
    setSortState((prev) => ({
      column,
      direction:
        prev.column === column && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  const handleLoadMore = () => {
    setLoadedCount((prev) => prev + PAGE_SIZE);
  };

  const handleToggleSelect = useCallback((name: string) => {
    setSelectedForComparison((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(name)) {
        newSet.delete(name);
      } else {
        newSet.add(name);
      }
      return newSet;
    });
  }, []);

  const handleRemoveFromComparison = useCallback((name: string) => {
    setSelectedForComparison((prev) => {
      const newSet = new Set(prev);
      newSet.delete(name);
      return newSet;
    });
  }, []);

  const handleClearComparison = useCallback(() => {
    setSelectedForComparison(new Set());
  }, []);

  const hasMore = pokemonList && loadedCount < pokemonList.results.length;
  const isLoading = isListLoading || isBatchLoading;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold text-white">Pokemon Stats</h1>

      {/* Comparison Table - at the top */}
      <ComparisonTable
        pokemon={comparisonPokemon}
        onRemove={handleRemoveFromComparison}
        onClearAll={handleClearComparison}
      />

      {/* Filters */}
      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <StatFilters filters={statFilters} onChange={setStatFilters} />
        </Card>
        <Card>
          <TypeFilter
            selectedTypes={selectedTypes}
            onChange={setSelectedTypes}
          />
        </Card>
      </div>

      {/* Results summary */}
      <p className="mb-4 text-gray-400">
        Showing {sortedPokemon.length} of {actualLoaded} loaded Pokemon
        {pokemonList && ` (${pokemonList.results.length} total)`}
      </p>

      {/* Table */}
      <Card className="mb-6 overflow-x-auto">
        {isLoading && pokemonData.length === 0 ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : (
          <StatsTable
            pokemon={sortedPokemon}
            sortState={sortState}
            onSort={handleSort}
            selectedForComparison={selectedForComparison}
            onToggleSelect={handleToggleSelect}
          />
        )}
      </Card>

      {/* Load More */}
      <div className="flex justify-center">
        {isLoading ? (
          <div className="flex items-center gap-2">
            <Spinner />
            <span className="text-gray-400">
              Loading... ({actualLoaded} / {loadedCount})
            </span>
          </div>
        ) : hasMore ? (
          <button
            onClick={handleLoadMore}
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-500"
          >
            Load More ({actualLoaded} / {pokemonList?.results.length})
          </button>
        ) : (
          <p className="text-gray-400">All Pokemon loaded</p>
        )}
      </div>
    </div>
  );
}
