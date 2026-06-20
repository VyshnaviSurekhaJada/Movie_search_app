import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'
import { useMovieLists } from '../context/MovieListsContext.jsx'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { favorites, watchlist } = useMovieLists()

  return (
    <header className="navbar">
      <div className="navbar__sprockets" aria-hidden="true" />
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          Cine<span className="navbar__brand-accent">Find</span>
        </NavLink>

        <nav className="navbar__links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              'navbar__link' + (isActive ? ' navbar__link--active' : '')
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              'navbar__link' + (isActive ? ' navbar__link--active' : '')
            }
          >
            Favorites
            {favorites.length > 0 && (
              <span className="navbar__badge">{favorites.length}</span>
            )}
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) =>
              'navbar__link' + (isActive ? ' navbar__link--active' : '')
            }
          >
            Watchlist
            {watchlist.length > 0 && (
              <span className="navbar__badge">{watchlist.length}</span>
            )}
          </NavLink>
        </nav>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark and light mode"
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  )
}
