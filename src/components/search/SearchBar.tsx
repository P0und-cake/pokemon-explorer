import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePokemonList } from '../../hooks/usePokemonList';
import { useDebounce } from '../../hooks/useDebounce';
import { formatPokemonName } from '../../utils/formatters';

interface SearchBarProps {
  large?: boolean;
}

export function SearchBar({ large = false }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();

  const debouncedQuery = useDebounce(query, 150);
  const { data: pokemonList } = usePokemonList();

  const filteredResults = useMemo(() => {
    if (!debouncedQuery || !pokemonList?.results) return [];

    const searchTerm = debouncedQuery.toLowerCase();
    const results = pokemonList.results.filter((pokemon) =>
      pokemon.name.includes(searchTerm)
    );

    results.sort((a, b) => {
      const aStarts = a.name.startsWith(searchTerm);
      const bStarts = b.name.startsWith(searchTerm);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return a.name.localeCompare(b.name);
    });

    return results.slice(0, 10);
  }, [debouncedQuery, pokemonList]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredResults]);

  useEffect(() => {
    if (selectedIndex >= 0 && listRef.current) {
      const item = listRef.current.children[selectedIndex] as HTMLElement;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const handleSelect = (name: string) => {
    setQuery('');
    setIsOpen(false);
    navigate(`/pokemon/${name}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || filteredResults.length === 0) {
      if (e.key === 'Enter' && query) {
        navigate(`/pokemon/${query.toLowerCase()}`);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredResults.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredResults[selectedIndex]) {
          handleSelect(filteredResults[selectedIndex].name);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        inputRef.current?.blur();
        break;
    }
  };

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => {
          setTimeout(() => setIsOpen(false), 150);
        }}
        onKeyDown={handleKeyDown}
        placeholder="Search Pokemon..."
        className={`w-full rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 ${
          large ? 'px-6 py-4 text-xl' : 'px-4 py-2'
        }`}
      />

      {isOpen && filteredResults.length > 0 && (
        <ul
          ref={listRef}
          className="absolute z-50 mt-1 max-h-80 w-full overflow-auto rounded-lg border border-gray-600 bg-gray-800 shadow-xl"
        >
          {filteredResults.map((pokemon, index) => (
            <li key={pokemon.name}>
              <button
                type="button"
                onMouseDown={() => handleSelect(pokemon.name)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`w-full px-4 py-2 text-left ${
                  index === selectedIndex
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-200 hover:bg-gray-700'
                }`}
              >
                {formatPokemonName(pokemon.name)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
