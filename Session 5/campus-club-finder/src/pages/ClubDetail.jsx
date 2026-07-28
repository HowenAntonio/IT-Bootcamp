import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { clubs } from '../data/clubs'

export default function ClubDetail() {
  const { clubId } = useParams()
  const club = clubs.find((c) => c.id === clubId)

  if (!club) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Club not found</h2>
        <Link to="/clubs" className="text-indigo-600 hover:text-indigo-800">
          Back to Clubs
        </Link>
      </div>
    )
  }

  const storageKey = 'joinedClubs'
  const getJoined = () => {
    try {
      const raw = localStorage.getItem(storageKey)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  const [joined, setJoined] = useState(() => getJoined().includes(club.id))

  const handleJoin = () => {
    const current = getJoined()
    if (!current.includes(club.id)) {
      const next = [...current, club.id]
      localStorage.setItem(storageKey, JSON.stringify(next))
      setJoined(true)
      alert(`You have joined ${club.name}!`)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/clubs" className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block">
        ← Back to Clubs
      </Link>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <img
          src={club.image}
          alt={club.name}
          className="w-full h-64 sm:h-96 object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        <div className="p-6 sm:p-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{club.name}</h1>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed">{club.description}</p>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
            <ul className="space-y-3">
              {club.events.map((evt, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3"
                >
                  <span className="text-gray-800 font-medium">{evt.name}</span>
                  <time className="text-sm text-gray-500">
                    {new Date(evt.date).toLocaleDateString()}
                  </time>
                </li>
              ))}
            </ul>
          </div>

          {joined ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-center font-medium">
              You have joined this club!
            </div>
          ) : (
            <button
              onClick={handleJoin}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Join Club
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
