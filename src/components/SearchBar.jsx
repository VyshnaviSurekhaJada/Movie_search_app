import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchMovies, getImageUrl } from '../services/api.js'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const debounceRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (query.trim().length < 2) {
      setSuggestions([])
      return
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const data = await searchMovies(query.trim())
        setSuggestions(data.results.slice(0, 5))
      } catch {
        setSuggestions([])
      }
    }, 350)

    return () => clearTimeout(debounceRef.current)
  }, [query])

  function handleSubmit(e) {
    e.preventDefault()
    setShowSuggestions(false)
    onSearch(query.trim())
  }

  function handleSuggestionClick(movie) {
    setShowSuggestions(false)
    setQuery(movie.title)
    navigate(`/movie/${movie.id}`)
  }

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="search-bar__form">
        <input
          type="text"
          className="search-bar__input"
          placeholder="Search for a movie…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          aria-label="Search for a movie"
        />
        <button type="submit" className="search-bar__button">
          Search
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="search-bar__suggestions">
          {suggestions.map((movie) => (
            <li key={movie.id}>
              <button
                type="button"
                className="search-bar__suggestion"
                onClick={() => handleSuggestionClick(movie)}
              >
                <img
                  src={getImageUrl(movie.poster_path) || ''}
                  alt=""
                  className="search-bar__suggestion-poster"
                />
                <span className="search-bar__suggestion-text">
                  <span className="search-bar__suggestion-title">
                    {movie.title}
                  </span>
                  <span className="search-bar__suggestion-year">
                    {movie.release_date?.slice(0, 4) || '—'}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
