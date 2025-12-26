// bitlinks/app/page.js - Simple version without Image
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-purple-100 min-h-screen">
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            The Best URL Shortener Tool
          </h1>
          <p className="text-lg mb-8 text-gray-700">
            We are the most straightforward URL Shortener in the world.
            Most of the url shorteners will track you or ask you to give
            your details for login but we don&apos;t do any of that.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/shorten">
              <button className="text-white bg-purple-500 shadow-lg px-6 py-3 rounded-lg font-bold hover:bg-purple-600">
                Try Now
              </button>
            </Link>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              <button className="text-white bg-purple-500 shadow-lg px-6 py-3 rounded-lg font-bold hover:bg-purple-600">
                Github
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}