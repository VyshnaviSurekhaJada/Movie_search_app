# CineFind — Movie Search App

A React movie search app built on **The Movie Database (TMDB) API**. Search
by title, browse trending and genre-filtered movies, view full details with
cast and crew, and save favorites or a watchlist — all persisted locally.

## Why TMDB instead of OMDb

The brief mentioned either OMDb or TMDB. TMDB was used here because it
natively supports trending movies, genre filtering, and discovery, which the
feature list calls for — OMDb only supports direct title search/lookup, so
trending and genre filtering aren't really possible with it.

## Features

- Search movies by title, with live debounced suggestions
- Trending movies on the homepage by default
- Genre filtering (dropdown, powered by TMDB's genre list)
- Pagination through results
- Movie details page: full overview, genres, runtime, language, rating,
  director, and top cast
- Favorites list and Watchlist, both persisted to Local Storage
- Dark / light mode toggle, persisted to Local Storage
- Responsive grid layout

## Tech Stack

- React 18 (functional components + hooks)
- React Router v6
- Axios
- Vite
- Plain CSS (custom design system in `src/App.css`)

## Project Structure

```
movie-search-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieList.jsx
│   │   ├── Navbar.jsx
│   │   ├── GenreFilter.jsx     (added — genre dropdown)
│   │   └── Pagination.jsx      (added — prev/next page controls)
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Favorites.jsx       (added — favorites grid)
│   │   └── Watchlist.jsx       (added — watchlist grid)
│   │
│   ├── context/
│   │   ├── ThemeContext.jsx        (added — dark/light mode)
│   │   └── MovieListsContext.jsx   (added — favorites & watchlist)
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── App.css
│
├── .env.example
├── package.json
└── README.md
```

Two extra component files, two extra pages, and a `context/` folder were
added beyond the original structure to cleanly support Favorites, Watchlist,
genre filtering, pagination, and the dark/light toggle — each is called out
above.

## Getting Started

### 1. Get a free TMDB API key

1. Create an account at [themoviedb.org](https://www.themoviedb.org/signup)
2. Go to **Settings → API** and request a key under the "Developer" option
   (approval is instant)
3. Copy your **API Key (v3 auth)**

### 2. Configure the environment

```bash
cp .env.example .env
```

Open `.env` and paste your key:

```
VITE_TMDB_API_KEY=your_actual_key_here
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the dev server

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### 5. Build for production

```bash
npm run build
npm run preview
```

## React Concepts Covered

- Functional components & JSX
- Props
- State management with `useState`
- Side effects with `useEffect` (data fetching, Local Storage sync, theme)
- React Context (`ThemeContext`, `MovieListsContext`) for state shared across
  pages without prop drilling
- API integration with Axios (`src/services/api.js`)
- Conditional rendering (loading, error, empty states)
- Lists and keys (`movies.map(...)`)
- React Router (`Routes`, `Route`, `Link`, `NavLink`, `useParams`,
  `useNavigate`)
- Event handling (search submit, debounced input, toggles, pagination)

## Notes on the Design

The visual identity leans into a film-strip motif: a row of "sprocket holes"
sits along the navbar's top edge and across each movie poster frame, and the
display type (Anton) reads like a cinema marquee. The marquee-gold accent
color is shared between dark and light themes so the toggle never has to
reinvent the palette — only the background/surface/ink values shift.
