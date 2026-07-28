export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About Campus Club Finder</h1>
      <p className="text-gray-700 text-lg mb-4">
        Campus Club Finder helps students discover, learn about, and join student clubs. Browse clubs, view details,
        and keep track of the ones you have joined—all in one place.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-3">Tech Stack</h2>
      <ul className="list-disc list-inside text-gray-700 space-y-1 mb-6">
        <li>Vite — Fast build tooling and dev server</li>
        <li>React — UI and state management</li>
        <li>React Router — Client-side routing</li>
        <li>Tailwind CSS — Utility-first styling</li>
        <li>localStorage — Client-side join persistence</li>
      </ul>
    </div>
  )
}
