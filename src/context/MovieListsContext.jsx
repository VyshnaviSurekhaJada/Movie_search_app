import { createContext, useContext, useEffect, useState } from 'react'

const MovieListsContext = createContext(null)

function loadList(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// Stores a lightweight snapshot of each movie so the Favorites/Watchlist
// pages don't need extra API calls to render their grids.
function snapshot(movie) {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  }
}

export function MovieListsProvider({ children }) {
  const [favorites, setFavorites] = useState(() => loadList('cinefind-favorites'))
  const [watchlist, setWatchlist] = useState(() => loadList('cinefind-watchlist'))

  useEffect(() => {
    localStorage.setItem('cinefind-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('cinefind-watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  function isFavorite(id) {
    return favorites.some((m) => m.id === id)
  }

  function isInWatchlist(id) {
    return watchlist.some((m) => m.id === id)
  }

  function toggleFavorite(movie) {
    setFavorites((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, snapshot(movie)]
    )
  }

  function toggleWatchlist(movie) {
    setWatchlist((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, snapshot(movie)]
    )
  }

  return (
    <MovieListsContext.Provider
      value={{
        favorites,
        watchlist,
        isFavorite,
        isInWatchlist,
        toggleFavorite,
        toggleWatchlist,
      }}
    >
      {children}
    </MovieListsContext.Provider>
  )
}

export function useMovieLists() {
  const ctx = useContext(MovieListsContext)
  if (!ctx)
    throw new Error('useMovieLists must be used within a MovieListsProvider')
  return ctx
}
