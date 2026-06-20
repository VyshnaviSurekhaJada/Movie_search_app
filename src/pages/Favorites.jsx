import MovieList from '../components/MovieList.jsx'
import { useMovieLists } from '../context/MovieListsContext.jsx'

export default function Favorites() {
  const { favorites } = useMovieLists()

  return (
    <div className="home">
      <section className="home__controls">
        <h2 className="home__heading">Your Favorites</h2>
      </section>
      <MovieList
        movies={favorites}
        loading={false}
        error={null}
        emptyMessage="You haven't favorited any movies yet. Hit ♡ on a movie card to add one."
      />
    </div>
  )
}
