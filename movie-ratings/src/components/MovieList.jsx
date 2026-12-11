import MovieCard from "./MovieCard";
function MovieList({ movies, onIncreaseRating, onDecreaseRating, onResetRating, onDecreaseMovie }) {

  return (
    <>
      {movies.length === 0 ? (
        <p>The movie list is empty.</p>
      ) : (
        movies.map((movie) => 
          <MovieCard key={movie.id} 
        movie={movie} 
        onIncreaseRating={onIncreaseRating} 
        onDecreaseRating={onDecreaseRating} 
        onResetRating={onResetRating}
        onDecreaseMovie={onDecreaseMovie}
         />
        )
      )}
    </>
  );
}

export default MovieList;