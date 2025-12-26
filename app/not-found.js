// bitlinks/app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h1 className="text-6xl font-bold text-purple-700 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Short URL Not Found</h2>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        The short URL you're looking for doesn't exist or has been removed.
      </p>
      <Link 
        href="/" 
        className="bg-purple-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-600 transition"
      >
        Go Home
      </Link>
    </div>
  );
}