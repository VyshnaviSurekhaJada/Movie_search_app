export default function GenreFilter({ genres, selectedGenre, onChange }) {
  return (
    <select
      className="genre-filter"
      value={selectedGenre || ''}
      onChange={(e) => onChange(e.target.value || null)}
      aria-label="Filter by genre"
    >
      <option value="">All genres</option>
      {genres.map((genre) => (
        <option key={genre.id} value={genre.id}>
          {genre.name}
        </option>
      ))}
    </select>
  )
}
