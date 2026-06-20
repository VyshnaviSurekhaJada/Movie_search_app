export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const cappedTotal = Math.min(totalPages, 500) // TMDB caps at 500 pages

  return (
    <div className="pagination">
      <button
        className="pagination__button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
      >
        ← Prev
      </button>
      <span className="pagination__status">
        Page {page} of {cappedTotal}
      </span>
      <button
        className="pagination__button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= cappedTotal}
      >
        Next →
      </button>
    </div>
  )
}
