// import { useEffect, useState } from "react";
// import toast, { Toaster } from 'react-hot-toast';
// import type { Movie } from '../../types/movie';
// import { fetchMovies } from "../../services/movieService"

// import SearchBar from "../SearchBar/SearchBar";
// import MovieGrid from '../MovieGrid/MovieGrid';
// import Loader from "../Loader/Loader";
// import ErrorMessage from "../ErrorMessage/ErrorMessage";
// import MovieModal from "../MovieModal/MovieModal";
// import styles from './App.module.css'

// export default function App() {
// 	const [query, setQuery] = useState<string>("");
// 	const [movies, setMovies] = useState<Movie[]>([]);
// 	const [movie, setMovie] = useState<Movie | null>(null)
// 	const [loading, setLoading] = useState<boolean>(false);
// 	const [error, setError] = useState<boolean>(false);

// 	function handleMovieClick(newMovie: Movie) {
// 		setMovie(newMovie);
// 	}

// 	useEffect(() => {
// 		if (!query) return;

// 		async function loadMovie() {
// 			setMovies([]);
// 			setError(false);
// 			setLoading(true);

// 			try {
// 				const newMovies = await fetchMovies(query)
// 				setMovies(newMovies);

// 				if (newMovies.length == 0) {
// 					toast.error('No movies found for your request.')
// 				}
// 			} catch {
// 				setError(true)
// 			}

// 			setLoading(false);
// 		}

// 		loadMovie();
// 	}, [query])

//   return (
//     <div className={styles.app}>
// 			<SearchBar onSubmit={setQuery} />
// 			{ loading && <Loader /> }
// 			{ movies.length > 0 && <MovieGrid onSelect={handleMovieClick} movies={movies} /> }
// 			{ error && <ErrorMessage /> }
// 			{ movie !== null && <MovieModal onClose={() => setMovie(null)} movie={movie} /> }
// 			<Toaster />
//     </div>
//   )
// }


import { useEffect, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import toast, { Toaster } from 'react-hot-toast';
import type { Movie } from '../../types/movie';
import { fetchMovies } from "../../services/movieService"

import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import styles from './App.module.css'
import ReactPaginate from "react-paginate";

export default function App() {
	const [query, setQuery] = useState<string>("");

	const [movie, setMovie] = useState<Movie | null>(null)

	const [currentPage, setCurrentPage] = useState(1);

	const { data, error, isLoading, isError, isSuccess } = useQuery({
		queryKey: ['myQueryKey', query, currentPage], 
		queryFn: () => fetchMovies(query, currentPage),
		enabled: query !== "",
		placeholderData: keepPreviousData
	})

	const totalPages = data?.total_pages ?? 0;

	function handleMovieClick(newMovie: Movie) {
		setMovie(newMovie);
	}

	useEffect(() => {
		if (!query) return;

		if (data?.results.length == 0) {
			toast.error('No movies found for your request.')
		}
	}, [data?.results.length, query])

  return (
    <div className={styles.app}>
			<SearchBar onSubmit={setQuery} />

			{isSuccess && totalPages > 1 && (
				<ReactPaginate
					pageCount={totalPages}
					pageRangeDisplayed={5}
					marginPagesDisplayed={1}
					onPageChange={({ selected }) => setCurrentPage(selected + 1)}
					forcePage={currentPage - 1}
					containerClassName={styles.pagination}
					activeClassName={styles.active}
					nextLabel="→"
					previousLabel="←"
				/>
			)}

			{ isLoading && <Loader /> }
			{ data && data.results.length > 0 && <MovieGrid onSelect={handleMovieClick} movies={data.results} /> }
			{ isError && <ErrorMessage message={error.message}/> }
			{ movie !== null && <MovieModal onClose={() => setMovie(null)} movie={movie} /> }

			<Toaster />
    </div>
  )
}