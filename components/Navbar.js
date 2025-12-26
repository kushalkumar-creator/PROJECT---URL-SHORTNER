// bitlinks/components/Navbar.js
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className='h-16 bg-purple-700 flex justify-between px-3 items-center text-white'>
      <div className="logo font-bold text-2xl">
        <Link href="/">BitLinks</Link>
      </div>
      <div className='flex justify-center gap-4 items-center'>
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/about" className="hover:underline">About</Link>
        <Link href="/shorten" className="hover:underline">Shorten</Link>
        <Link href="/contact" className="hover:underline">Contact us</Link>
        <div className='flex gap-3'>
          <Link href="/shorten">
            <button className='bg-purple-500 shadow-lg px-4 py-2 rounded-lg font-bold hover:bg-purple-600'>
              Try Now
            </button>
          </Link>
          <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
            <button className='bg-purple-500 shadow-lg px-4 py-2 rounded-lg font-bold hover:bg-purple-600'>
              Github
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}