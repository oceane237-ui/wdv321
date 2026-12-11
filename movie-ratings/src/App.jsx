import { useEffect, useState } from 'react'
import './App.css'
import MovieCard from './components/MovieCard';
import MovieList from './components/MovieList';

function App() {
  const [movies, setMovies] = useState([
    {id: 1, title: "Avengers", rating: 0},
    {id: 2, title: "Inception", rating: 0}
  ]);
  const [newMovieTitle, setNewMovieTitle] = useState("");

  useEffect(() => {
    console.log("Movies updated:", movies);
  }, [movies]);
  useEffect(() => {
    console.log("New movie title updated:", newMovieTitle);
  }, [newMovieTitle]);

const handleIncreaseRating = (movie) => {
  setMovies((currentMovies) => 
     currentMovies.map((currentMovie) => 
      currentMovie.id === movie.id ?
        { ...currentMovie, rating: currentMovie.rating + 1 }
      : currentMovie
    )
  )
}
const handleDecreaseRating = (movie) => {
  if (movie.rating === 0) {
    alert("Rating cannot be less than 0");
  } else {
    setMovies((currentMovies) => 
       currentMovies.map((currentMovie) => 
        currentMovie.id === movie.id ?
          { ...currentMovie, rating: currentMovie.rating - 1 }
        : currentMovie
      )
    )
  }
}
const handleResetRating = (movie) => {
    setMovies((currentMovies) => 
       currentMovies.map((currentMovie) => 
        currentMovie.id === movie.id ?
          { ...currentMovie, rating: 0 }
        : currentMovie
      )
    )
  }
  const handleAddMovie = (event) => {
    event.preventDefault();
    console.log("Adding movie:", newMovieTitle);
    const title = newMovieTitle.trim();
    if (title === "") {
      alert("Movie title cannot be empty");
      return;
    }
    const newMovie = {
      id: Date.now(),
      title: title,
      rating: 0
    };
    setMovies([...movies, newMovie]);
    setNewMovieTitle("");
  }
  const handleDecreaseMovie = (movie) => {
    setMovies((currentMovies) => 
       currentMovies.filter((currentMovie) => 
        currentMovie.id !== movie.id
      )
    )
  }
 

  return (
    <div>
      <h1>Movie Ratings</h1>
      <input 
      id="movie-title" 
      type="text" 
      placeholder="Enter movie title" 
      onChange={(event) => setNewMovieTitle(event.target.value)} />
      <button type="button" onClick={handleAddMovie}> Add Movie</button>
      

      <MovieList movies={movies} 
      onIncreaseRating={handleIncreaseRating} 
      onDecreaseRating={handleDecreaseRating} 
      onResetRating={handleResetRating}
      onDecreaseMovie={handleDecreaseMovie} />
      </div>
  )
}

export default App
