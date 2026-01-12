import { SearchBar } from '../components/search/SearchBar';

export function HomePage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4">
      <h1 className="mb-2 text-4xl font-bold text-white">Pokemon Explorer</h1>
      <p className="mb-8 text-gray-400">
        Search for any Pokemon to view its details
      </p>
      <div className="w-full max-w-xl">
        <SearchBar large />
      </div>
    </div>
  );
}
