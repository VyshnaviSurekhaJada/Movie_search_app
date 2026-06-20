import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import Favorites from './pages/Favorites.jsx'
import Watchlist from './pages/Watchlist.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { MovieListsProvider } from './context/MovieListsContext.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <MovieListsProvider>
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/watchlist" element={<Watchlist />} />
          </Routes>
        </main>
      </MovieListsProvider>
    </ThemeProvider>
  )
}
