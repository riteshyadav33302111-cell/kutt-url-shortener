export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto my-16 bg-pink-100 rounded-xl shadow-lg p-8">
      <h1 className="text-4xl font-bold text-pink-600 mb-4">
        Contact Us
      </h1>

      <p className="text-gray-700 mb-8">
        Have a question, suggestion, or found a bug? We'd love to hear from you.
        Fill out the form below and we'll get back to you as soon as possible.
      </p>

      <form className="space-y-5">
        <div>
          <label className="block font-semibold mb-2">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border border-pink-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border border-pink-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Message</label>
          <textarea
            rows="5"
            placeholder="Write your message..."
            className="w-full border border-pink-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-pink-400"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-6 py-3 rounded-lg transition"
        >
          Send Message
        </button>
      </form>

      <div className="mt-10 border-t border-pink-300 pt-6">
        <h2 className="text-2xl font-semibold text-pink-600 mb-3">
          Project Information
        </h2>

        <p className="text-gray-700">
          <strong>Project:</strong> KUTT - URL Shortener
        </p>

        <p className="text-gray-700">
          <strong>Built With:</strong> Next.js, React, MongoDB & Tailwind CSS
        </p>

        <p className="text-gray-700">
          <strong>Email:</strong> riteshyadav33302111@gmail.com
        </p>
      </div>
    </div>
  );
}