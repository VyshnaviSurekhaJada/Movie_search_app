import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
console.log("TMDB API KEY:", API_KEY)
const BASE_URL = 'https://api.themoviedb.org/3'

export const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
export const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280'

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
})

export function getImageUrl(path, base = IMAGE_BASE) {
  return path ? `${base}${path}` : null
}

export async function searchMovies(query, page = 1) {
  const { data } = await tmdb.get('/search/movie', {
    params: { query, page, include_adult: false },
  })
  return data // { results, page, total_pages, total_results }
}

export async function getTrending(page = 1) {
  const { data } = await tmdb.get('/trending/movie/week', { params: { page } })
  return data
}

export async function discoverByGenre(genreId, page = 1) {
  const { data } = await tmdb.get('/discover/movie', {
    params: { with_genres: genreId, page, sort_by: 'popularity.desc' },
  })
  return data
}

export async function getGenres() {
  const { data } = await tmdb.get('/genre/movie/list')
  return data.genres // [{ id, name }]
}

export async function getMovieDetails(id) {
  const { data } = await tmdb.get(`/movie/${id}`, {
    params: { append_to_response: 'credits' },
  })
  return data
}
