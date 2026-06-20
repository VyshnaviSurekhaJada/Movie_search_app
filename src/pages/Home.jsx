import { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import GenreFilter from '../components/GenreFilter.jsx'
import MovieList from '../components/MovieList.jsx'
import Pagination from '../components/Pagination.jsx'
import {
  searchMovies,
  getTrending,
  discoverByGenre,
  getGenres,
} from '../services/api.js'

export default function Home() {
  const [query, setQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [page, setPage] = useState(1)

  const [movies, setMovies] = useState([])
  const [totalPages, setTotalPages] = useState(1)
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getGenres().then(setGenres).catch(() => setGenres([]))
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    const request = query
      ? searchMovies(query, page)
      : selectedGenre
      ? discoverByGenre(selectedGenre, page)
      : getTrending(page)

    request
      .then((data) => {
        if (!active) return
        setMovies(data.results || [])
        setTotalPages(data.total_pages || 1)
      })
      .catch(() => {
        if (!active) return
        setError(
          'Something went wrong fetching movies. Check your API key and connection.'
        )
        setMovies([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [query, selectedGenre, page])

  function handleSearch(newQuery) {
    setQuery(newQuery)
    setSelectedGenre(null)
    setPage(1)
  }

  function handleGenreChange(genreId) {
    setSelectedGenre(genreId)
    setQuery('')
    setPage(1)
  }

  let heading = 'Now Trending'
  if (query) heading = `Results for "${query}"`
  else if (selectedGenre) {
    const g = genres.find((g) => String(g.id) === String(selectedGenre))
    heading = g ? `${g.name} Movies` : 'Filtered Movies'
  }

  return (
    <div className="home">
      <section className="home__hero">
        <h1 className="home__hero-title">Find your next watch.</h1>
        <SearchBar onSearch={handleSearch} />
      </section>

      <section className="home__controls">
        <h2 className="home__heading">{heading}</h2>
        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onChange={handleGenreChange}
        />
      </section>

      <MovieList
        movies={movies}
        loading={loading}
        error={error}
        emptyMessage="No movies matched your search. Try another title."
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={(p) => setPage(p)}
      />
    </div>
  )
}
