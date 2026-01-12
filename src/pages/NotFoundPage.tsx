import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 text-6xl font-bold text-gray-600">404</h1>
      <p className="mb-6 text-xl text-gray-400">Page not found</p>
      <Link
        to="/"
        className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-500"
      >
        Go Home
      </Link>
    </div>
  );
}
