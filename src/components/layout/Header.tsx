import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="border-b border-gray-700 bg-gray-800">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold text-white hover:text-blue-400">
          Pokemon Explorer
        </Link>
        <nav>
          <Link
            to="/pokemon/stats"
            className="text-gray-400 hover:text-white"
          >
            Stats
          </Link>
        </nav>
      </div>
    </header>
  );
}
