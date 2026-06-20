import { Link } from 'react-router-dom'
import { getImageUrl } from '../services/api.js'
import { useMovieLists } from '../context/MovieListsContext.jsx'

export default function MovieCard({ movie }) {
  const { isFavorite, isInWatchlist, toggleFavorite, toggleWatchlist } =
    useMovieLists()

  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—'
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'
  const poster = getImageUrl(movie.poster_path)

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-card__poster-link">
        <div className="movie-card__frame">
          <div className="movie-card__sprockets movie-card__sprockets--top" />
          {poster ? (
            <img
              src={poster}
              alt={`${movie.title} poster`}
              className="movie-card__poster"
              loading="lazy"
            />
          ) : (
            <div className="movie-card__poster movie-card__poster--placeholder">
              No Poster
            </div>
          )}
          <div className="movie-card__sprockets movie-card__sprockets--bottom" />
        </div>
        <span className="movie-card__rating">★ {rating}</span>
      </Link>

      <div className="movie-card__info">
        <Link to={`/movie/${movie.id}`} className="movie-card__title">
          {movie.title}
        </Link>
        <span className="movie-card__year">{year}</span>
      </div>

      <div className="movie-card__actions">
        <button
          className={
            'movie-card__action' +
            (isFavorite(movie.id) ? ' movie-card__action--active' : '')
          }
          onClick={() => toggleFavorite(movie)}
          aria-label={
            isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'
          }
        >
          {isFavorite(movie.id) ? '♥ Favorited' : '♡ Favorite'}
        </button>
        <button
          className={
            'movie-card__action' +
            (isInWatchlist(movie.id) ? ' movie-card__action--active' : '')
          }
          onClick={() => toggleWatchlist(movie)}
          aria-label={
            isInWatchlist(movie.id)
              ? 'Remove from watchlist'
              : 'Add to watchlist'
          }
        >
          {isInWatchlist(movie.id) ? '🔖 Saved' : '🔖 Watchlist'}
        </button>
      </div>
    </div>
  )
}
