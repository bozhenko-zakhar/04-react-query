import type { Movie } from "../types/movie";
import axios from "axios"

interface MoviesHttpResponse {
	results: Movie[];
	total_pages: number;
}

export async function fetchMovies(query: string, page: number): Promise<MoviesHttpResponse> {
	const response = await axios.get<MoviesHttpResponse>("https://api.themoviedb.org/3/search/movie", {
		params: {
			query: query,
			page: page,
		},
		headers: {
			Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
		}
	});

	return response.data;
}