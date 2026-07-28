import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <section className="bg-indigo-700 text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
              Welcome to Campus Club Finder
            </h1>
            <p className="text-lg sm:text-xl text-indigo-100 mb-8">
              Discover student clubs, explore upcoming events, and join communities that match your interests.
            </p>
            <Link
              to="/clubs"
              className="inline-block bg-white text-indigo-700 font-bold py-3 px-8 rounded-lg shadow hover:bg-gray-100 transition-colors"
            >
              Explore Clubs
            </Link>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img
              src="/images/hero.jpg"
              alt="Students exploring clubs"
              className="rounded-2xl shadow-2xl max-h-80 object-cover"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Join a Club?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Clubs are the best way to meet like-minded people, develop new skills, and make the most of your campus experience.
          </p>
        </div>
      </section>
    </div>
  )
}
