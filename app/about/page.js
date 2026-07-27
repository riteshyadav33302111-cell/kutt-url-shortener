import React from "react";
export default function About() {
  return (
    <div className="max-w-4xl mx-auto my-16 bg-pink-100 rounded-xl p-8 shadow-lg">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">
        About KUTT
      </h1>

      <p className="text-gray-700 text-lg leading-8 mb-6">
        <span className="font-semibold">KUTT</span> is a simple and fast URL
        Shortener built with <span className="font-semibold">Next.js</span> and{" "}
        <span className="font-semibold">MongoDB</span>. It converts long,
        difficult-to-share links into short and memorable URLs.
      </p>

      <h2 className="text-2xl font-semibold text-pink-600 mb-3">
        How It Works
      </h2>

      <ul className="list-disc ml-6 text-gray-700 leading-8 mb-6">
        <li>Enter any long URL.</li>
        <li>Choose your own custom short name.</li>
        <li>Click the Generate button.</li>
        <li>Your URL is securely stored in MongoDB.</li>
        <li>Share your shortened link with anyone.</li>
        <li>When someone opens the short link, they are automatically redirected to the original website.</li>
      </ul>

      <h2 className="text-2xl font-semibold text-pink-600 mb-3">
        Features
      </h2>

      <ul className="list-disc ml-6 text-gray-700 leading-8 mb-6">
        <li>Create custom short URLs.</li>
        <li>Duplicate short URL protection.</li>
        <li>Instant redirection.</li>
        <li>Simple, clean, and responsive interface.</li>
        <li>Built using the Next.js App Router.</li>
      </ul>

      <h2 className="text-2xl font-semibold text-pink-600 mb-3">
        Tech Stack
      </h2>

      <div className="flex flex-wrap gap-3 mt-4">
        {["Next.js", "React", "MongoDB", "JavaScript", "Tailwind CSS"].map(
          (tech) => (
            <span
              key={tech}
              className="bg-pink-500 text-white px-4 py-2 rounded-full font-medium"
            >
              {tech}
            </span>
          )
        )}
      </div>
    </div>
  );
}