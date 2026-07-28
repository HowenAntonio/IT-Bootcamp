import { Link } from "react-router-dom";

export default function ClubCard({ club, viewMode }) {
  return (
    <div
      className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow ${
        viewMode === "list" ? "flex flex-col sm:flex-row" : "flex flex-col"
      }`}
    >
      <img
        src={club.image}
        alt={club.name}
        className={`object-cover ${
          viewMode === "list" ? "w-full sm:w-48 h-48 sm:h-auto" : "w-full h-48"
        }`}
        onError={(e) => {
          e.target.style.display = "none";
        }}
      />
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{club.name}</h3>
        <p className="text-gray-600 mb-4 flex-1">{club.shortDescription}</p>
        <Link
          to={`/clubs/${club.id}`}
          className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
