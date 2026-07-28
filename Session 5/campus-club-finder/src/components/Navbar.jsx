import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-sm font-medium ${
      isActive
        ? "bg-indigo-700 text-white"
        : "text-indigo-100 hover:bg-indigo-500 hover:text-white"
    }`;

  return (
    <nav className="bg-indigo-600 shadow-lg" aria-label="Main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink
              to="/"
              className="text-white text-xl font-bold"
              aria-label="Campus Club Finder Home"
            >
              Campus Club Finder
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={linkClass} end>
                Home
              </NavLink>
              <NavLink to="/clubs" className={linkClass}>
                Clubs
              </NavLink>
              <NavLink to="/about" className={linkClass}>
                About
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
