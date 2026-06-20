import MovieCard from './MovieCard.jsx'

export default function MovieList({ movies, loading, error, emptyMessage }) {
  if (loading) {
    return (
      <div className="movie-list movie-list--loading">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="movie-card-skeleton" />
        ))}
      </div>
    )
  }

  if (error) {
    return <p className="movie-list__error">{error}</p>
  }

  if (!movies || movies.length === 0) {
    return (
      <p className="movie-list__empty">
        {emptyMessage || 'No movies found.'}
      </p>
    )
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
