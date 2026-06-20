import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getMovieDetails, getImageUrl, BACKDROP_BASE } from '../services/api.js'
import { useMovieLists } from '../context/MovieListsContext.jsx'

export default function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isFavorite, isInWatchlist, toggleFavorite, toggleWatchlist } =
    useMovieLists()

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    getMovieDetails(id)
      .then((data) => {
        if (active) setMovie(data)
      })
      .catch(() => {
        if (active) setError('Could not load this movie. Please try again.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id])

  if (loading) return <p className="details__status">Loading…</p>
  if (error) return <p className="details__status details__status--error">{error}</p>
  if (!movie) return null

  const director = movie.credits?.crew?.find((c) => c.job === 'Director')
  const cast = movie.credits?.cast?.slice(0, 8) || []
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—'
  const runtime = movie.runtime ? `${movie.runtime} min` : '—'
  const language = movie.original_language?.toUpperCase() || '—'
  const backdrop = getImageUrl(movie.backdrop_path, BACKDROP_BASE)

  return (
    <div className="details">
      <Link to="/" className="details__back">
        ← Back to search
      </Link>

      {backdrop && (
        <div
          className="details__backdrop"
          style={{ backgroundImage: `url(${backdrop})` }}
        />
      )}

      <div className="details__content">
        <img
          src={getImageUrl(movie.poster_path) || ''}
          alt={`${movie.title} poster`}
          className="details__poster"
        />

        <div className="details__main">
          <h1 className="details__title">
            {movie.title}{' '}
            <span className="details__year">({year})</span>
          </h1>
          {movie.tagline && <p className="details__tagline">{movie.tagline}</p>}

          <div className="details__meta">
            <span className="details__meta-item">★ {movie.vote_average?.toFixed(1) ?? 'N/A'}</span>
            <span className="details__meta-item">{runtime}</span>
            <span className="details__meta-item">{language}</span>
          </div>

          <div className="details__genres">
            {movie.genres?.map((g) => (
              <span key={g.id} className="details__genre-tag">
                {g.name}
              </span>
            ))}
          </div>

          <p className="details__overview">{movie.overview}</p>

          <p className="details__crew">
            <strong>Director:</strong> {director ? director.name : 'Unknown'}
          </p>

          {cast.length > 0 && (
            <div className="details__cast">
              <h3 className="details__section-title">Cast</h3>
              <div className="details__cast-grid">
                {cast.map((actor) => (
                  <div key={actor.id} className="details__cast-member">
                    <img
                      src={getImageUrl(actor.profile_path) || ''}
                      alt={actor.name}
                      className="details__cast-photo"
                    />
                    <span className="details__cast-name">{actor.name}</span>
                    <span className="details__cast-character">
                      {actor.character}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="details__actions">
            <button
              className={
                'details__action' +
                (isFavorite(movie.id) ? ' details__action--active' : '')
              }
              onClick={() => toggleFavorite(movie)}
            >
              {isFavorite(movie.id) ? '♥ Favorited' : '♡ Add to Favorites'}
            </button>
            <button
              className={
                'details__action' +
                (isInWatchlist(movie.id) ? ' details__action--active' : '')
              }
              onClick={() => toggleWatchlist(movie)}
            >
              {isInWatchlist(movie.id) ? '🔖 Saved' : '🔖 Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
