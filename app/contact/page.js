// bitlinks/app/contact/page.js
export const metadata = {
  title: "Contact",
  description: "Get in touch with us.",
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold mb-6">Contact</h1>

      <p className="mb-8 text-gray-700">
        Have a question or want to work with us? Send a message and we’ll respond
        as soon as possible.
      </p>

      <form className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            id="name"
            type="text"
            className="w-full border rounded-md px-3 py-2"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="w-full border rounded-md px-3 py-2"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            Message
          </label>
          <textarea
            id="message"
            rows="5"
            className="w-full border rounded-md px-3 py-2"
            placeholder="Your message"
          />
        </div>

        <button
          type="submit"
          className="px-5 py-2 rounded-md bg-black text-white hover:bg-gray-800"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}
