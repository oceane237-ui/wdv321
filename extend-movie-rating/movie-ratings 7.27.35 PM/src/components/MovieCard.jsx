import  { useState } from 'react';
function MovieCard({movie, onIncreaseRating, onDecreaseRating, onResetRating, onDecreaseMovie, onToggleWatched}) {
   //const [rating, setRating] = useState(0);
    return (
    <div>
      <h2>{movie.title}</h2>
      <p>Rating: {movie.rating} ⭐⭐⭐⭐</p>
      <p>Watched: {movie.watched ? "Watched" : "Not Watched"}</p>
      <p></p>
      <button onClick={() => onIncreaseRating(movie)}> Add star</button>
      <button onClick={() => onDecreaseRating(movie)}> Remove star  </button>
      <button onClick={() => onResetRating(movie)}> Reset Rating</button>
      <button onClick={() => onDecreaseMovie(movie)}> Remove Movie</button>
      <button onClick={() => onToggleWatched(movie)}> Toggle Watched</button>
      </div>);
}
export default MovieCard;