import MovieCard from "./MovieCard";
function MovieList({ movies, onIncreaseRating, onDecreaseRating, onResetRating, onDecreaseMovie ,onToggleWatched}) {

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
        onToggleWatched={onToggleWatched}
         />
        )
      )}
    </>
  );
}

export default MovieList;