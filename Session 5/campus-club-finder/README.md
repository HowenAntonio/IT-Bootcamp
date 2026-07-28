# Campus Club Finder
A lightweight single-page web app built for university students to discover, view details about, and join student clubs.

## Features
- Browse 5 default student clubs with images and descriptions
- Click into any club to see full details and upcoming events
- Join clubs with one click; membership persists in localStorage
- Sort clubs by name (A–Z / Z–A)
- Toggle between Grid and List view on the Clubs page
- Reactive navigation with an accessible navbar

## Tech Stack
- [Vite](https://vitejs.dev/) for setup & bundling
- [React](https://react.dev/) for UI and state
- [React Router](https://reactrouter.com/) for client-side routing
- [Tailwind CSS](https://tailwindcss.com/) for styling

## Getting Started
### Prerequisites
- Node.js 18+
- npm (or pnpm / yarn)

### Installation
```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build
```bash
npm run build
npm run preview
```

## Project Structure
```
campus-club-finder/
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.js
├── tailwind.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   └── clubs.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ClubCard.jsx
│   └── pages/
│       ├── Home.jsx
│       ├── Clubs.jsx
│       ├── ClubDetail.jsx
│       ├── About.jsx
│       └── NotFound.jsx
└── public/
    └── images/
        ├── robotics.jpg
        ├── coding.jpg
        ├── photography.jpg
        ├── music.jpg
        ├── gaming.jpg
        └── hero.jpg
```

## Notes
- No backend. All data lives in `src/data/clubs.js`.
- Joined clubs are stored under the `joinedClubs` key in `localStorage`.
- Replace the images in `public/images/` with real photos to finish the visual design.