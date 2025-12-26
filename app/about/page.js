// bitlinks/app/about/page.js
export const metadata = {
  title: "About Us",
  description: "Learn more about our mission, values, and team.",
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold mb-6">About Us</h1>

      <p className="mb-4 text-gray-700">
        We build modern, reliable web applications focused on performance,
        usability, and long-term maintainability. Our goal is to solve real
        problems through thoughtful software design.
      </p>

      <p className="mb-4 text-gray-700">
        This application is built with Next.js and follows best practices for
        accessibility, security, and scalability.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-medium mb-2">Our Values</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Clarity over complexity</li>
          <li>Performance by default</li>
          <li>User-focused design</li>
          <li>Continuous improvement</li>
        </ul>
      </section>
    </main>
  );
}
