import MovieList from '../components/MovieList.jsx'
import { useMovieLists } from '../context/MovieListsContext.jsx'

export default function Watchlist() {
  const { watchlist } = useMovieLists()

  return (
    <div className="home">
      <section className="home__controls">
        <h2 className="home__heading">Your Watchlist</h2>
      </section>
      <MovieList
        movies={watchlist}
        loading={false}
        error={null}
        emptyMessage="Your watchlist is empty. Hit 🔖 on a movie card to save one for later."
      />
    </div>
  )
}
