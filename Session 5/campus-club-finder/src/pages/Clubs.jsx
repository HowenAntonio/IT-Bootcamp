import { useState, useMemo } from 'react'
import ClubCard from '../components/ClubCard'
import { clubs } from '../data/clubs'

export default function Clubs() {
  const [sortOrder, setSortOrder] = useState('az')
  const [viewMode, setViewMode] = useState('grid')

  const sortedClubs = useMemo(() => {
    return [...clubs].sort((a, b) => {
      const cmp = a.name.localeCompare(b.name)
      return sortOrder === 'az' ? cmp : -cmp
    })
  }, [sortOrder])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900">All Clubs</h1>
        <div className="flex flex-wrap items-center gap-4">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Sort clubs"
          >
            <option value="az">Name A-Z</option>
            <option value="za">Name Z-A</option>
          </select>
          <div className="flex rounded-md shadow-sm" role="group" aria-label="View toggle">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 text-sm font-medium border ${
                viewMode === 'grid'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              } rounded-l-md`}
              aria-pressed={viewMode === 'grid'}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 text-sm font-medium border ${
                viewMode === 'list'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              } rounded-r-md`}
              aria-pressed={viewMode === 'list'}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedClubs.map((club) => (
            <ClubCard key={club.id} club={club} viewMode={viewMode} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {sortedClubs.map((club) => (
            <ClubCard key={club.id} club={club} viewMode={viewMode} />
          ))}
        </div>
      )}
    </div>
  )
}
